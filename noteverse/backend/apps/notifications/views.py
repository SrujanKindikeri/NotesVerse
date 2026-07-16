from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Notification


class NotificationListView(APIView):
    """GET /api/v1/notifications/"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        unread_only = request.query_params.get('unread') == 'true'
        qs = Notification.objects.filter(user=request.user)
        if unread_only:
            qs = qs.filter(is_read=False)
        data = [
            {
                'id': str(n.id), 'type': n.type, 'title': n.title,
                'body': n.body, 'link': n.link, 'is_read': n.is_read,
                'created_at': n.created_at,
            }
            for n in qs[:50]
        ]
        unread_count = Notification.objects.filter(user=request.user, is_read=False).count()
        return Response({'success': True, 'data': data, 'unread_count': unread_count})


class NotificationMarkReadView(APIView):
    """POST /api/v1/notifications/read/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        ids = request.data.get('ids', [])
        if ids:
            Notification.objects.filter(user=request.user, id__in=ids).update(is_read=True)
        else:
            Notification.objects.filter(user=request.user).update(is_read=True)
        return Response({'success': True, 'message': 'Notifications marked as read.'})
