from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import ActivityLog, User, UserProfile


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display   = ['email', 'username', 'full_name', 'is_active', 'is_staff', 'date_joined']
    list_filter    = ['is_active', 'is_staff', 'is_verified']
    search_fields  = ['email', 'username', 'full_name']
    ordering       = ['-date_joined']
    readonly_fields = ['id', 'date_joined', 'last_login']

    fieldsets = (
        (None,             {'fields': ('id', 'email', 'password')}),
        ('Personal info',  {'fields': ('username', 'full_name', 'avatar', 'bio')}),
        ('Permissions',    {'fields': ('is_active', 'is_staff', 'is_superuser', 'is_verified', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('date_joined', 'last_login')}),
    )
    add_fieldsets = (
        (None, {'classes': ('wide',), 'fields': ('email', 'username', 'full_name', 'password1', 'password2')}),
    )


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display  = ['user', 'theme', 'ai_model', 'storage_used', 'study_streak']
    search_fields = ['user__email', 'user__username']
    readonly_fields = ['storage_used', 'notes_count', 'ai_requests']


@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display   = ['user', 'action', 'ip_address', 'created_at']
    list_filter    = ['action']
    search_fields  = ['user__email']
    readonly_fields = ['id', 'created_at']
