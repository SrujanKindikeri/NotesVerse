import uuid

from django.conf import settings
from django.db import models
from simple_history.models import HistoricalRecords


def attachment_upload_path(instance, filename):
    return f'attachments/{instance.note.id}/{filename}'


class Tag(models.Model):
    id    = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user  = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='tags')
    name  = models.CharField(max_length=100)
    slug  = models.SlugField(max_length=100, db_index=True)
    color = models.CharField(max_length=7, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table    = 'tags'
        unique_together = [('user', 'slug')]
        ordering    = ['name']

    def __str__(self):
        return self.name


class Note(models.Model):
    id            = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title         = models.CharField(max_length=500, blank=True, default='Untitled')
    content       = models.JSONField(default=dict, blank=True)     # TipTap JSON doc
    content_text  = models.TextField(blank=True)                   # for FTS
    workspace     = models.ForeignKey(
        'workspaces.Workspace', on_delete=models.CASCADE, related_name='notes'
    )
    notebook      = models.ForeignKey(
        'workspaces.Notebook', on_delete=models.SET_NULL, null=True, blank=True, related_name='notes'
    )
    folder        = models.ForeignKey(
        'workspaces.Folder', on_delete=models.SET_NULL, null=True, blank=True, related_name='notes'
    )
    tags          = models.ManyToManyField(Tag, blank=True, related_name='notes')
    created_by    = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notes'
    )
    last_edited_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='edited_notes'
    )

    # State flags
    is_favorite   = models.BooleanField(default=False, db_index=True)
    is_archived   = models.BooleanField(default=False, db_index=True)
    is_trashed    = models.BooleanField(default=False, db_index=True)
    is_public     = models.BooleanField(default=False)

    # Metadata
    emoji         = models.CharField(max_length=10, blank=True)
    cover_image   = models.ImageField(upload_to='covers/', blank=True, null=True)
    word_count    = models.PositiveIntegerField(default=0)
    reading_time  = models.PositiveSmallIntegerField(default=1)  # minutes
    version       = models.PositiveIntegerField(default=1)

    created_at    = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at    = models.DateTimeField(auto_now=True,     db_index=True)

    # django-simple-history tracks changes automatically
    history       = HistoricalRecords(table_name='note_history')

    class Meta:
        db_table = 'notes'
        ordering = ['-updated_at']
        indexes  = [
            models.Index(fields=['workspace', 'updated_at']),
            models.Index(fields=['created_by', 'is_trashed']),
            models.Index(fields=['is_favorite', 'created_by']),
        ]

    def __str__(self):
        return self.title


class NoteVersion(models.Model):
    """Explicit version snapshots (in addition to django-simple-history)."""

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey(Note, on_delete=models.CASCADE, related_name='versions')
    content    = models.JSONField()
    version    = models.PositiveIntegerField()
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    change_summary = models.CharField(max_length=255, blank=True)

    class Meta:
        db_table = 'note_versions'
        ordering = ['-version']
        unique_together = [('note', 'version')]


class Attachment(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey(Note, on_delete=models.CASCADE, related_name='attachments')
    file       = models.FileField(upload_to=attachment_upload_path)
    file_name  = models.CharField(max_length=255)
    file_size  = models.PositiveIntegerField()
    file_type  = models.CharField(max_length=100)
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'attachments'
        ordering = ['-uploaded_at']


class Comment(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey(Note, on_delete=models.CASCADE, related_name='comments')
    author     = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    content    = models.TextField()
    parent     = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies')
    is_resolved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'comments'
        ordering = ['created_at']


class Reminder(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey(Note, on_delete=models.CASCADE, related_name='reminders')
    user       = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    remind_at  = models.DateTimeField(db_index=True)
    message    = models.CharField(max_length=500, blank=True)
    is_sent    = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'reminders'
        ordering = ['remind_at']
