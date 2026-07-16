from rest_framework import status
from rest_framework.exceptions import APIException


class NoteVerseAPIException(APIException):
    """Base exception for all NoteVerse API errors."""
    status_code = status.HTTP_500_INTERNAL_SERVER_ERROR
    default_detail = 'An unexpected error occurred.'
    default_code = 'error'


class ValidationException(NoteVerseAPIException):
    status_code = status.HTTP_400_BAD_REQUEST
    default_detail = 'Invalid input data.'
    default_code = 'validation_error'


class PermissionDeniedException(NoteVerseAPIException):
    status_code = status.HTTP_403_FORBIDDEN
    default_detail = 'You do not have permission to perform this action.'
    default_code = 'permission_denied'


class ResourceNotFoundException(NoteVerseAPIException):
    status_code = status.HTTP_404_NOT_FOUND
    default_detail = 'The requested resource was not found.'
    default_code = 'not_found'


class RateLimitException(NoteVerseAPIException):
    status_code = status.HTTP_429_TOO_MANY_REQUESTS
    default_detail = 'Too many requests. Please slow down.'
    default_code = 'rate_limit_exceeded'


class AIServiceException(NoteVerseAPIException):
    status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    default_detail = 'AI service is currently unavailable.'
    default_code = 'ai_service_error'
