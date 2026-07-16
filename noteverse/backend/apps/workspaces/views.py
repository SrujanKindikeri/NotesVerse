from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from core.permissions import IsOwner, IsWorkspaceMember
from .models import Folder, Notebook, Workspace, WorkspaceMember
from .serializers import (
    FolderSerializer,
    NotebookSerializer,
    WorkspaceCreateSerializer,
    WorkspaceMemberSerializer,
    WorkspaceSerializer,
)


class WorkspaceViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return (
            Workspace.objects.filter(members__user=self.request.user)
            .select_related('owner')
            .prefetch_related('members__user')
        )

    def get_serializer_class(self):
        if self.action == 'create':
            return WorkspaceCreateSerializer
        return WorkspaceSerializer

    def perform_create(self, serializer):
        workspace = serializer.save(owner=self.request.user)
        # Auto-add creator as owner member
        WorkspaceMember.objects.create(
            workspace=workspace,
            user=self.request.user,
            role='owner',
        )

    @action(detail=True, methods=['post'], url_path='members')
    def add_member(self, request, pk=None):
        workspace = self.get_object()
        self.check_object_permissions(request, workspace)
        serializer = WorkspaceMemberSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(workspace=workspace)
        return Response({'success': True, 'data': serializer.data}, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['delete'], url_path='members/(?P<user_id>[^/.]+)')
    def remove_member(self, request, pk=None, user_id=None):
        workspace = self.get_object()
        WorkspaceMember.objects.filter(workspace=workspace, user_id=user_id).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class NotebookViewSet(viewsets.ModelViewSet):
    serializer_class   = NotebookSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notebook.objects.filter(
            workspace__members__user=self.request.user,
        ).select_related('workspace', 'created_by')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class FolderViewSet(viewsets.ModelViewSet):
    serializer_class   = FolderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Folder.objects.filter(
            notebook__workspace__members__user=self.request.user,
        )

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
