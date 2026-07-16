"""WSGI config for NoteVerse project."""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'noteverse.settings.production')

application = get_wsgi_application()
