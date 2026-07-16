"""
API v1 URL Configuration
────────────────────────────────────────────────────────────
All endpoints are prefixed with /api/v1/ from the root urls.py
"""
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
    TokenBlacklistView,
)

from apps.ai.views import (
    AIChatViewSet,
    AIExplainView,
    AIFlashcardViewSet,
    AIGenerateTagsView,
    AIGenerateTitleView,
    AIRewriteView,
    AISummarizeView,
)
from apps.analytics.views import ActivityLogView, DashboardAnalyticsView
from apps.notifications.views import NotificationListView, NotificationMarkReadView
from apps.notes.views import AttachmentViewSet, NoteViewSet, TagViewSet
from apps.search.views import SearchView
from apps.users.views import MeViewSet, RegisterView
from apps.workspaces.views import FolderViewSet, NotebookViewSet, WorkspaceViewSet

router = DefaultRouter()

# Notes & Organization
router.register(r'notes',       NoteViewSet,      basename='notes')
router.register(r'tags',        TagViewSet,       basename='tags')
router.register(r'attachments', AttachmentViewSet, basename='attachments')
router.register(r'workspaces',  WorkspaceViewSet, basename='workspaces')
router.register(r'notebooks',   NotebookViewSet,  basename='notebooks')
router.register(r'folders',     FolderViewSet,    basename='folders')

# AI
router.register(r'ai/chat',        AIChatViewSet,       basename='ai-chat')
router.register(r'ai/flashcards',  AIFlashcardViewSet,  basename='ai-flashcards')

urlpatterns = [
    # ── Auth ──────────────────────────────────────────────────
    path('auth/register/',        RegisterView.as_view(),           name='auth-register'),
    path('auth/token/',           TokenObtainPairView.as_view(),    name='token-obtain'),
    path('auth/token/refresh/',   TokenRefreshView.as_view(),       name='token-refresh'),
    path('auth/token/verify/',    TokenVerifyView.as_view(),        name='token-verify'),
    path('auth/token/blacklist/', TokenBlacklistView.as_view(),     name='token-blacklist'),
    path('auth/me/',              MeViewSet.as_view({'get': 'me', 'patch': 'update_me'}), name='auth-me'),
    path('auth/me/profile/',      MeViewSet.as_view({'patch': 'update_profile'}),         name='auth-me-profile'),
    path('auth/me/password/',     MeViewSet.as_view({'post': 'change_password'}),         name='auth-me-password'),
    path('auth/me/avatar/',       MeViewSet.as_view({'delete': 'remove_avatar'}),         name='auth-me-avatar'),

    # ── AI ────────────────────────────────────────────────────
    path('ai/summarize/',       AISummarizeView.as_view(),       name='ai-summarize'),
    path('ai/rewrite/',         AIRewriteView.as_view(),         name='ai-rewrite'),
    path('ai/explain/',         AIExplainView.as_view(),         name='ai-explain'),
    path('ai/generate-title/',  AIGenerateTitleView.as_view(),   name='ai-generate-title'),
    path('ai/generate-tags/',   AIGenerateTagsView.as_view(),    name='ai-generate-tags'),

    # ── Search ────────────────────────────────────────────────
    path('search/', SearchView.as_view(), name='search'),

    # ── Analytics ─────────────────────────────────────────────
    path('analytics/dashboard/', DashboardAnalyticsView.as_view(), name='analytics-dashboard'),
    path('analytics/activity/',  ActivityLogView.as_view(),         name='analytics-activity'),

    # ── Notifications ─────────────────────────────────────────
    path('notifications/',       NotificationListView.as_view(),    name='notifications'),
    path('notifications/read/',  NotificationMarkReadView.as_view(), name='notifications-read'),

    # ── Router URLs ───────────────────────────────────────────
    path('', include(router.urls)),
]
