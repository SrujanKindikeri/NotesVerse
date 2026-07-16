"""
Run with: python manage.py shell < scripts/create_superuser.py
Or use environment variables: DJANGO_SUPERUSER_EMAIL, DJANGO_SUPERUSER_PASSWORD
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'noteverse.settings.development')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

email    = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'admin@noteverse.app')
password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'admin123!')
username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')

if not User.objects.filter(email=email).exists():
    User.objects.create_superuser(email=email, username=username, password=password)
    print(f'✅ Superuser created: {email}')
else:
    print(f'ℹ️  Superuser already exists: {email}')
