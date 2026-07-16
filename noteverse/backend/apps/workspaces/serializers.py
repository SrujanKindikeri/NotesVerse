from rest_framework import serializers

from apps.users.serializers import UserBriefSerializer
from .models import Folder, Notebook, Workspace, WorkspaceMember


class WorkspaceMemberSerializer(serializers.ModelSerializer):
    user = UserBriefSerializer(read_only=True)
    user_id = serializers.UUIDField(write_only=True)

    class Meta:
        model = WorkspaceMember
        fields = ['id', 'user', 'user_id', 'role', 'joined_at']
        read_only_fields = ['id', 'joined_at']


class WorkspaceSerializer(serializers.ModelSerializer):
    owner   = UserBriefSerializer(read_only=True)
    members = WorkspaceMemberSerializer(many=True, read_only=True)
    notes_count = serializers.SerializerMethodField()

    class Meta:
        model = Workspace
        fields = ['id', 'name', 'slug', 'description', 'icon', 'color',
                  'owner', 'members', 'is_personal', 'notes_count',
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'slug', 'owner', 'created_at', 'updated_at']

    def get_notes_count(self, obj):
        return obj.notes.count()


class WorkspaceCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Workspace
        fields = ['name', 'description', 'icon', 'color']


class NotebookSerializer(serializers.ModelSerializer):
    folders_count = serializers.SerializerMethodField()
    notes_count   = serializers.SerializerMethodField()

    class Meta:
        model = Notebook
        fields = ['id', 'workspace', 'name', 'description', 'icon', 'color',
                  'order', 'created_by', 'folders_count', 'notes_count',
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

    def get_folders_count(self, obj):
        return obj.folders.count()

    def get_notes_count(self, obj):
        return obj.notes.count()


class FolderSerializer(serializers.ModelSerializer):
    children    = serializers.SerializerMethodField()
    notes_count = serializers.SerializerMethodField()

    class Meta:
        model = Folder
        fields = ['id', 'notebook', 'parent', 'name', 'icon', 'order',
                  'children', 'notes_count', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_children(self, obj):
        return FolderSerializer(obj.children.all(), many=True).data

    def get_notes_count(self, obj):
        return obj.notes.count()
