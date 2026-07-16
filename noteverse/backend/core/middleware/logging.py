import logging
import time
import uuid

logger = logging.getLogger('noteverse.requests')


class RequestLoggingMiddleware:
    """
    Logs every request with method, path, status, and duration.
    Attaches a unique request_id to each request for tracing.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = str(uuid.uuid4())[:8]
        request.request_id = request_id
        start = time.monotonic()

        response = self.get_response(request)

        duration_ms = round((time.monotonic() - start) * 1000, 2)
        user = getattr(request, 'user', None)
        user_repr = str(user.pk) if user and user.is_authenticated else 'anon'

        logger.info(
            '[%s] %s %s %s %sms user=%s',
            request_id,
            request.method,
            request.path,
            response.status_code,
            duration_ms,
            user_repr,
        )

        response['X-Request-ID'] = request_id
        response['X-Response-Time'] = f'{duration_ms}ms'
        return response
