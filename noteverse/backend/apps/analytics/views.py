from datetime import timedelta

from django.db.models import Count
from django.db.models.functions import TruncDate, TruncWeek
from django.utils import timezone
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.notes.models import Note, Tag
from apps.users.models import ActivityLog, UserProfile


class DashboardAnalyticsView(APIView):
    """GET /api/v1/analytics/dashboard/"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user  = request.user
        today = timezone.now()
        week_ago  = today - timedelta(days=7)
        month_ago = today - timedelta(days=30)

        notes_qs = Note.objects.filter(created_by=user, is_trashed=False)

        total_notes    = notes_qs.count()
        notes_this_week  = notes_qs.filter(created_at__gte=week_ago).count()
        notes_this_month = notes_qs.filter(created_at__gte=month_ago).count()
        favorites_count  = notes_qs.filter(is_favorite=True).count()

        # Weekly activity (notes created per day)
        weekly_activity = (
            notes_qs.filter(created_at__gte=week_ago)
            .annotate(date=TruncDate('created_at'))
            .values('date')
            .annotate(count=Count('id'))
            .order_by('date')
        )

        # Monthly activity
        monthly_activity = (
            notes_qs.filter(created_at__gte=month_ago)
            .annotate(week=TruncWeek('created_at'))
            .values('week')
            .annotate(count=Count('id'))
            .order_by('week')
        )

        # Most used tags
        top_tags = (
            Tag.objects.filter(user=user)
            .annotate(count=Count('notes'))
            .order_by('-count')[:10]
            .values('name', 'color', 'count')
        )

        # Profile stats
        profile = getattr(user, 'profile', None)
        ai_requests   = profile.ai_requests if profile else 0
        storage_used  = profile.storage_used if profile else 0
        storage_limit = profile.storage_limit if profile else 1073741824
        study_streak  = profile.study_streak if profile else 0

        return Response({
            'success': True,
            'data': {
                'total_notes':     total_notes,
                'notes_this_week':  notes_this_week,
                'notes_this_month': notes_this_month,
                'favorites_count':  favorites_count,
                'ai_requests':      ai_requests,
                'storage_used':     storage_used,
                'storage_limit':    storage_limit,
                'study_streak':     study_streak,
                'weekly_activity':  list(weekly_activity),
                'monthly_activity': list(monthly_activity),
                'top_tags':         list(top_tags),
            },
        })


class ActivityLogView(APIView):
    """GET /api/v1/analytics/activity/"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        days    = int(request.query_params.get('days', 30))
        cutoff  = timezone.now() - timedelta(days=days)
        logs    = ActivityLog.objects.filter(user=request.user, created_at__gte=cutoff).order_by('-created_at')[:100]
        data    = [{'action': l.action, 'metadata': l.metadata, 'created_at': l.created_at} for l in logs]
        return Response({'success': True, 'data': data})
