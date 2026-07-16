from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response

from core.utils import calculate_reading_time, extract_plain_text
from .models import Attachment, Comment, Note, NoteVersion, Reminder, Tag
from .serializers import (
    AttachmentSerializer,
    CommentSerializer,
    NoteDetailSerializer,
    NoteListSerializer,
    NoteVersionSerializer,
    ReminderSerializer,
    TagSerializer,
)


class TagViewSet(viewsets.ModelViewSet):
    serializer_class   = TagSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Tag.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        from core.utils import generate_slug
        name = serializer.validated_data['name']
        serializer.save(user=self.request.user, slug=generate_slug(name))


class NoteViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    filter_backends    = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields   = ['workspace', 'notebook', 'folder', 'is_favorite', 'is_archived', 'is_trashed']
    search_fields      = ['title', 'content_text']
    ordering_fields    = ['created_at', 'updated_at', 'title']
    ordering           = ['-updated_at']

    def get_queryset(self):
        return (
            Note.objects.filter(
                workspace__members__user=self.request.user,
            )
            .select_related('workspace', 'notebook', 'folder', 'created_by', 'last_edited_by')
            .prefetch_related('tags', 'attachments')
            .distinct()
        )

    def get_serializer_class(self):
        if self.action == 'list':
            return NoteListSerializer
        return NoteDetailSerializer

    def perform_create(self, serializer):
        note = serializer.save(
            created_by=self.request.user,
            last_edited_by=self.request.user,
        )
        self._update_stats(note)

    def perform_update(self, serializer):
        note = serializer.save(last_edited_by=self.request.user)
        self._update_stats(note)
        # Save a version snapshot
        NoteVersion.objects.create(
            note=note,
            content=note.content,
            version=note.version,
            created_by=self.request.user,
        )

    def _update_stats(self, note: Note):
        """Recalculate word count and reading time from plain text."""
        plain = extract_plain_text(str(note.content))
        note.content_text = plain
        note.word_count   = len(plain.split())
        note.reading_time = calculate_reading_time(plain)
        note.save(update_fields=['content_text', 'word_count', 'reading_time'])

    # ── Extra actions ────────────────────────────────────────

    @action(detail=True, methods=['post'])
    def favorite(self, request, pk=None):
        note = self.get_object()
        note.is_favorite = not note.is_favorite
        note.save(update_fields=['is_favorite'])
        return Response({'success': True, 'is_favorite': note.is_favorite})

    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        note = self.get_object()
        note.is_archived = not note.is_archived
        note.save(update_fields=['is_archived'])
        return Response({'success': True, 'is_archived': note.is_archived})

    @action(detail=True, methods=['post'])
    def trash(self, request, pk=None):
        note = self.get_object()
        note.is_trashed = not note.is_trashed
        note.save(update_fields=['is_trashed'])
        return Response({'success': True, 'is_trashed': note.is_trashed})

    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        note = self.get_object()
        note.is_trashed  = False
        note.is_archived = False
        note.save(update_fields=['is_trashed', 'is_archived'])
        return Response({'success': True})

    @action(detail=True, methods=['get'])
    def versions(self, request, pk=None):
        note     = self.get_object()
        versions = NoteVersion.objects.filter(note=note)
        return Response({'success': True, 'data': NoteVersionSerializer(versions, many=True).data})

    @action(detail=True, methods=['post'], url_path='versions/(?P<version_id>[^/.]+)/restore')
    def restore_version(self, request, pk=None, version_id=None):
        note    = self.get_object()
        version = NoteVersion.objects.get(id=version_id, note=note)
        note.content = version.content
        note.version += 1
        note.save(update_fields=['content', 'version'])
        return Response({'success': True, 'data': NoteDetailSerializer(note).data})

    @action(detail=True, methods=['get', 'post'])
    def comments(self, request, pk=None):
        note = self.get_object()
        if request.method == 'GET':
            comments = note.comments.filter(parent=None).select_related('author').prefetch_related('replies__author')
            return Response({'success': True, 'data': CommentSerializer(comments, many=True).data})
        serializer = CommentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(note=note, author=request.user)
        return Response({'success': True, 'data': serializer.data}, status=status.HTTP_201_CREATED)


class AttachmentViewSet(viewsets.ModelViewSet):
    serializer_class   = AttachmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes     = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        return Attachment.objects.filter(
            note__workspace__members__user=self.request.user,
        )

    def perform_create(self, serializer):
        file = self.request.FILES.get('file')
        serializer.save(
            uploaded_by=self.request.user,
            file_name=file.name if file else '',
            file_size=file.size if file else 0,
            file_type=file.content_type if file else '',
        )
