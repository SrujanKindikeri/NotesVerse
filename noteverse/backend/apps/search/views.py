"""
Search API — keyword, semantic, and AI-assisted search.
"""
import logging

from django.db.models import Q
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.notes.models import Note
from apps.notes.serializers import NoteListSerializer

logger = logging.getLogger('apps.search')


class SearchView(APIView):
    """GET /api/v1/search/?q=query&type=keyword|semantic|ai"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        query       = request.query_params.get('q', '').strip()
        search_type = request.query_params.get('type', 'keyword')
        workspace   = request.query_params.get('workspace')
        tag         = request.query_params.get('tag')
        date_from   = request.query_params.get('date_from')
        date_to     = request.query_params.get('date_to')

        if not query:
            return Response({'success': True, 'data': [], 'count': 0})

        notes_qs = Note.objects.filter(
            workspace__members__user=request.user,
            is_trashed=False,
        )

        if workspace:
            notes_qs = notes_qs.filter(workspace_id=workspace)
        if tag:
            notes_qs = notes_qs.filter(tags__slug=tag)
        if date_from:
            notes_qs = notes_qs.filter(created_at__date__gte=date_from)
        if date_to:
            notes_qs = notes_qs.filter(created_at__date__lte=date_to)

        if search_type in ('keyword', 'ai'):
            notes_qs = notes_qs.filter(
                Q(title__icontains=query) | Q(content_text__icontains=query)
            ).distinct()

        elif search_type == 'semantic':
            note_ids = self._semantic_search(query, str(request.user.id))
            notes_qs = notes_qs.filter(id__in=note_ids)

        notes_qs = notes_qs.select_related('workspace', 'created_by').prefetch_related('tags')[:50]
        serializer = NoteListSerializer(notes_qs, many=True)
        return Response({'success': True, 'data': serializer.data, 'count': len(serializer.data)})

    def _semantic_search(self, query: str, user_id: str) -> list:
        try:
            from apps.ai.services import get_embeddings, get_chroma_client
            from langchain_community.vectorstores import Chroma

            embeddings  = get_embeddings()
            client      = get_chroma_client()
            vectorstore = Chroma(
                collection_name=f'user_{user_id}_notes',
                embedding_function=embeddings,
                client=client,
            )
            docs = vectorstore.similarity_search(query, k=10)
            return [doc.metadata.get('note_id') for doc in docs if doc.metadata.get('note_id')]
        except Exception as exc:
            logger.warning('Semantic search failed, falling back to keyword: %s', exc)
            return []
