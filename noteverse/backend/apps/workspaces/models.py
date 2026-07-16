import uuid

from django.conf import settings
from django.db import models

from core.utils import generate_slug


class Workspace(models.Model):
    """Top-level organizational unit. A user can belong to many workspaces."""

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name        = models.CharField(max_length=255)
    slug        = models.SlugField(max_length=255, unique=True, db_index=True)
    description = models.TextField(blank=True)
    icon        = models.CharField(max_length=10, blank=True)   # emoji
    color       = models.CharField(max_length=7, blank=True)    # hex color
    owner       = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='owned_workspaces',
    )
    is_personal = models.BooleanField(default=False)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'workspaces'
        ordering = ['-created_at']
        indexes  = [models.Index(fields=['owner', 'created_at'])]

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_slug(self.name)
        super().save(*args, **kwargs)


class WorkspaceMember(models.Model):
    """Many-to-many through model for workspace membership with roles."""

    ROLE_CHOICES = [
        ('owner',  'Owner'),
        ('admin',  'Admin'),
        ('editor', 'Editor'),
        ('viewer', 'Viewer'),
    ]

    id        = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    workspace = models.ForeignKey(Workspace, on_delete=models.CASCADE, related_name='members')
    user      = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='workspace_memberships',
    )
    role      = models.CharField(max_length=10, choices=ROLE_CHOICES, default='editor')
    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'workspace_members'
        unique_together = [('workspace', 'user')]
        indexes = [models.Index(fields=['workspace', 'user'])]

    def __str__(self):
        return f'{self.user.email} in {self.workspace.name} ({self.role})'


class Notebook(models.Model):
    """Collection of notes within a workspace."""

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    workspace   = models.ForeignKey(Workspace, on_delete=models.CASCADE, related_name='notebooks')
    name        = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    icon        = models.CharField(max_length=10, blank=True)
    color       = models.CharField(max_length=7, blank=True)
    order       = models.PositiveIntegerField(default=0)
    created_by  = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_notebooks',
    )
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'notebooks'
        ordering = ['order', 'name']
        indexes  = [models.Index(fields=['workspace', 'order'])]

    def __str__(self):
        return f'{self.workspace.name} / {self.name}'


class Folder(models.Model):
    """Nested folder structure within a notebook."""

    id       = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    notebook = models.ForeignKey(Notebook, on_delete=models.CASCADE, related_name='folders')
    parent   = models.ForeignKey(
        'self', on_delete=models.CASCADE, null=True, blank=True, related_name='children'
    )
    name     = models.CharField(max_length=255)
    icon     = models.CharField(max_length=10, blank=True)
    order    = models.PositiveIntegerField(default=0)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_folders',
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'folders'
        ordering = ['order', 'name']

    def __str__(self):
        return self.name
