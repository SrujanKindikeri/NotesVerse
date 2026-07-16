from django.conf import settings
from django.core.exceptions import ValidationError


ALLOWED_IMAGE_TYPES = {'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'}
ALLOWED_DOCUMENT_TYPES = {
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain', 'text/markdown',
}
ALLOWED_AUDIO_TYPES = {'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a'}


def validate_file_size(file):
    """Reject files exceeding MAX_UPLOAD_SIZE."""
    max_size = getattr(settings, 'MAX_UPLOAD_SIZE', 50 * 1024 * 1024)
    if file.size > max_size:
        max_mb = max_size // (1024 * 1024)
        raise ValidationError(f'File size exceeds {max_mb} MB limit.')


def validate_file_type(file, allowed_types: set):
    """Validate MIME type against an allowed set."""
    import magic
    mime = magic.from_buffer(file.read(2048), mime=True)
    file.seek(0)
    if mime not in allowed_types:
        raise ValidationError(f'File type "{mime}" is not allowed.')
    return mime


def validate_image(file):
    """Validate that the uploaded file is an allowed image type."""
    validate_file_size(file)
    validate_file_type(file, ALLOWED_IMAGE_TYPES)
