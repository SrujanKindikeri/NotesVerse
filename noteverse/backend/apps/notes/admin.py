from django.contrib import admin

from .models import Attachment, Comment, Note, NoteVersion, Reminder, Tag


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display  = ['name', 'user', 'slug', 'color']
    search_fields = ['name', 'user__email']


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display  = ['title', 'workspace', 'created_by', 'is_favorite', 'is_archived', 'is_trashed', 'updated_at']
    list_filter   = ['is_favorite', 'is_archived', 'is_trashed', 'is_public']
    search_fields = ['title', 'content_text', 'created_by__email']
    readonly_fields = ['id', 'word_count', 'reading_time', 'version', 'created_at', 'updated_at']
    filter_horizontal = ['tags']


@admin.register(NoteVersion)
class NoteVersionAdmin(admin.ModelAdmin):
    list_display  = ['note', 'version', 'created_by', 'created_at']
    readonly_fields = ['id', 'created_at']


@admin.register(Attachment)
class AttachmentAdmin(admin.ModelAdmin):
    list_display  = ['file_name', 'note', 'file_type', 'file_size', 'uploaded_at']
    readonly_fields = ['id', 'uploaded_at']


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display  = ['author', 'note', 'is_resolved', 'created_at']
    list_filter   = ['is_resolved']
