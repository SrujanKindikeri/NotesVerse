import uuid

from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _


class UserManager(BaseUserManager):
    def create_user(self, email, username, password=None, **extra_fields):
        if not email:
            raise ValueError('Email is required.')
        if not username:
            raise ValueError('Username is required.')
        email = self.normalize_email(email)
        user = self.model(email=email, username=username, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, username, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        return self.create_user(email, username, password, **extra_fields)


def avatar_upload_path(instance, filename):
    ext = filename.rsplit('.', 1)[-1]
    return f'avatars/{instance.id}.{ext}'


class User(AbstractBaseUser, PermissionsMixin):
    """Custom user model with email as primary identifier."""

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email      = models.EmailField(_('email address'), unique=True, db_index=True)
    username   = models.CharField(max_length=150, unique=True, db_index=True)
    full_name  = models.CharField(max_length=255, blank=True)
    avatar     = models.ImageField(upload_to=avatar_upload_path, blank=True, null=True)
    bio        = models.TextField(blank=True)
    is_active  = models.BooleanField(default=True)
    is_staff   = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)
    date_joined = models.DateTimeField(default=timezone.now)
    last_login  = models.DateTimeField(null=True, blank=True)

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['username']

    objects = UserManager()

    class Meta:
        db_table = 'users'
        verbose_name = _('user')
        verbose_name_plural = _('users')
        indexes = [
            models.Index(fields=['email']),
            models.Index(fields=['username']),
        ]

    def __str__(self):
        return self.email

    @property
    def display_name(self):
        return self.full_name or self.username


class UserProfile(models.Model):
    """Extended user preferences and settings."""

    THEME_CHOICES     = [('light', 'Light'), ('dark', 'Dark'), ('system', 'System')]
    FONT_SIZE_CHOICES = [('sm', 'Small'), ('md', 'Medium'), ('lg', 'Large')]
    EDITOR_CHOICES    = [('rich', 'Rich Text'), ('markdown', 'Markdown')]

    id      = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user    = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    theme   = models.CharField(max_length=10, choices=THEME_CHOICES, default='system')
    language       = models.CharField(max_length=10, default='en')
    font_size      = models.CharField(max_length=5, choices=FONT_SIZE_CHOICES, default='md')
    editor_mode    = models.CharField(max_length=10, choices=EDITOR_CHOICES, default='rich')
    ai_model       = models.CharField(max_length=50, default='llama3')

    # Notification preferences (JSON)
    notification_preferences = models.JSONField(default=dict)

    # Storage tracking
    storage_used  = models.BigIntegerField(default=0)
    storage_limit = models.BigIntegerField(default=1073741824)  # 1 GB

    # Stats
    notes_count    = models.PositiveIntegerField(default=0)
    ai_requests    = models.PositiveIntegerField(default=0)
    study_streak   = models.PositiveIntegerField(default=0)
    last_active    = models.DateTimeField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'user_profiles'

    def __str__(self):
        return f'Profile of {self.user.email}'

    def get_default_notification_preferences(self):
        return {
            'email_reminders':    True,
            'push_notifications': True,
            'shared_notes':       True,
            'comments':           True,
            'ai_completion':      True,
        }

    def save(self, *args, **kwargs):
        if not self.notification_preferences:
            self.notification_preferences = self.get_default_notification_preferences()
        super().save(*args, **kwargs)


class ActivityLog(models.Model):
    """Tracks user activity for analytics."""

    ACTION_CHOICES = [
        ('note_created',  'Note Created'),
        ('note_updated',  'Note Updated'),
        ('note_deleted',  'Note Deleted'),
        ('note_viewed',   'Note Viewed'),
        ('ai_request',    'AI Request'),
        ('search',        'Search'),
        ('login',         'Login'),
        ('export',        'Export'),
    ]

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user       = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activity_logs')
    action     = models.CharField(max_length=50, choices=ACTION_CHOICES, db_index=True)
    metadata   = models.JSONField(default=dict, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        db_table = 'activity_logs'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['action', 'created_at']),
        ]

    def __str__(self):
        return f'{self.user.email} — {self.action}'
