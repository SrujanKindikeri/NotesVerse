from rest_framework import serializers

from apps.users.serializers import UserBriefSerializer
from .models import Attachment, Comment, Note, NoteVersion, Reminder, Tag


class TagSerializer(serializers.ModelSerializer):
    notes_count = serializers.SerializerMethodField()

    class Meta:
        model  = Tag
        fields = ['id', 'name', 'slug', 'color', 'notes_count']
        read_only_fields = ['id', 'slug']

    def get_notes_count(self, obj):
        return obj.notes.count()


class AttachmentSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Attachment
        fields = ['id', 'file', 'file_name', 'file_size', 'file_type', 'uploaded_at']
        read_only_fields = ['id', 'file_name', 'file_size', 'file_type', 'uploaded_at']


class CommentSerializer(serializers.ModelSerializer):
    author  = UserBriefSerializer(read_only=True)
    replies = serializers.SerializerMethodField()

    class Meta:
        model  = Comment
        fields = ['id', 'author', 'content', 'parent', 'replies', 'is_resolved', 'created_at', 'updated_at']
        read_only_fields = ['id', 'author', 'created_at', 'updated_at']

    def get_replies(self, obj):
        if obj.parent is None:
            return CommentSerializer(obj.replies.all(), many=True).data
        return []


class NoteVersionSerializer(serializers.ModelSerializer):
    created_by = UserBriefSerializer(read_only=True)

    class Meta:
        model  = NoteVersion
        fields = ['id', 'version', 'change_summary', 'created_by', 'created_at']
        read_only_fields = fields


class NoteListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views."""
    tags        = TagSerializer(many=True, read_only=True)
    created_by  = UserBriefSerializer(read_only=True)

    class Meta:
        model  = Note
        fields = [
            'id', 'title', 'emoji', 'workspace', 'notebook', 'folder',
            'tags', 'is_favorite', 'is_archived', 'is_trashed',
            'word_count', 'reading_time', 'created_by',
            'created_at', 'updated_at',
        ]


class NoteDetailSerializer(serializers.ModelSerializer):
    """Full serializer including content and related data."""
    tags          = TagSerializer(many=True, read_only=True)
    attachments   = AttachmentSerializer(many=True, read_only=True)
    created_by    = UserBriefSerializer(read_only=True)
    last_edited_by = UserBriefSerializer(read_only=True)
    tag_ids       = serializers.ListField(
        child=serializers.UUIDField(), write_only=True, required=False
    )

    class Meta:
        model  = Note
        fields = [
            'id', 'title', 'content', 'emoji', 'cover_image',
            'workspace', 'notebook', 'folder',
            'tags', 'tag_ids', 'attachments',
            'is_favorite', 'is_archived', 'is_trashed', 'is_public',
            'word_count', 'reading_time', 'version',
            'created_by', 'last_edited_by',
            'created_at', 'updated_at',
        ]
        read_only_fields = [
            'id', 'word_count', 'reading_time', 'version',
            'created_by', 'last_edited_by', 'created_at', 'updated_at',
        ]

    def create(self, validated_data):
        tag_ids = validated_data.pop('tag_ids', [])
        note = Note.objects.create(**validated_data)
        if tag_ids:
            note.tags.set(tag_ids)
        return note

    def update(self, instance, validated_data):
        tag_ids = validated_data.pop('tag_ids', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tag_ids is not None:
            instance.tags.set(tag_ids)
        return instance


class ReminderSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Reminder
        fields = ['id', 'note', 'remind_at', 'message', 'is_sent', 'created_at']
        read_only_fields = ['id', 'is_sent', 'created_at']
