import logging

from django.core.exceptions import ValidationError as DjangoValidationError
from django.http import Http404
from rest_framework import status
from rest_framework.exceptions import APIException
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger('noteverse.exceptions')


def custom_exception_handler(exc, context):
    """
    Custom exception handler that returns consistent error responses.

    Response format:
    {
        "success": false,
        "error": {
            "code": "error_code",
            "message": "Human-readable message",
            "details": {}  // optional field-level errors
        }
    }
    """
    # Let DRF handle the initial processing
    response = exception_handler(exc, context)

    if response is None:
        # Handle Django native exceptions not caught by DRF
        if isinstance(exc, DjangoValidationError):
            response = Response(
                _format_error('validation_error', str(exc), status.HTTP_400_BAD_REQUEST),
                status=status.HTTP_400_BAD_REQUEST,
            )
        elif isinstance(exc, Http404):
            response = Response(
                _format_error('not_found', 'Resource not found.', status.HTTP_404_NOT_FOUND),
                status=status.HTTP_404_NOT_FOUND,
            )
        else:
            logger.exception('Unhandled exception', exc_info=exc)
            response = Response(
                _format_error('server_error', 'An unexpected error occurred.', status.HTTP_500_INTERNAL_SERVER_ERROR),
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
        return response

    # Re-shape DRF error responses
    if isinstance(exc, APIException):
        code = getattr(exc, 'default_code', 'error')
        message = _extract_message(exc.detail)
        details = exc.detail if isinstance(exc.detail, dict) else None

        response.data = _format_error(code, message, response.status_code, details)

    return response


def _format_error(code: str, message: str, status_code: int, details=None) -> dict:
    data = {
        'success': False,
        'error': {
            'code': code,
            'message': message,
            'status': status_code,
        },
    }
    if details:
        data['error']['details'] = details
    return data


def _extract_message(detail) -> str:
    if isinstance(detail, str):
        return detail
    if isinstance(detail, list):
        if detail and hasattr(detail[0], 'string'):
            return str(detail[0])
        return ', '.join(str(d) for d in detail)
    if isinstance(detail, dict):
        first_key = next(iter(detail))
        return f'{first_key}: {_extract_message(detail[first_key])}'
    return str(detail)
