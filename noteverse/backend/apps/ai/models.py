import uuid

from django.conf import settings
from django.db import models


class AIConversation(models.Model):
    """RAG chat session tied to a user."""

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user       = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='ai_conversations')
    title      = models.CharField(max_length=500, blank=True, default='New Conversation')
    workspace  = models.ForeignKey('workspaces.Workspace', on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'ai_conversations'
        ordering = ['-updated_at']


class AIMessage(models.Model):
    ROLE_CHOICES = [('user', 'User'), ('assistant', 'Assistant'), ('system', 'System')]

    id           = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    conversation = models.ForeignKey(AIConversation, on_delete=models.CASCADE, related_name='messages')
    role         = models.CharField(max_length=10, choices=ROLE_CHOICES)
    content      = models.TextField()
    sources      = models.JSONField(default=list, blank=True)  # retrieved note references
    tokens_used  = models.PositiveIntegerField(default=0)
    model_used   = models.CharField(max_length=100, blank=True)
    created_at   = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'ai_messages'
        ordering = ['created_at']


class Flashcard(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey('notes.Note', on_delete=models.CASCADE, related_name='flashcards')
    user       = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    front      = models.TextField()
    back       = models.TextField()
    difficulty = models.PositiveSmallIntegerField(default=0)  # 0=new, 1=easy, 2=medium, 3=hard
    next_review = models.DateTimeField(null=True, blank=True)
    review_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'flashcards'
        ordering = ['next_review', '-created_at']


class Quiz(models.Model):
    QUIZ_TYPE_CHOICES = [('mcq', 'MCQ'), ('true_false', 'True/False'), ('short_answer', 'Short Answer')]

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    note       = models.ForeignKey('notes.Note', on_delete=models.CASCADE, related_name='quizzes')
    user       = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    quiz_type  = models.CharField(max_length=15, choices=QUIZ_TYPE_CHOICES)
    question   = models.TextField()
    options    = models.JSONField(default=list, blank=True)   # for MCQ
    answer     = models.TextField()
    explanation = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'quizzes'


class PDFDocument(models.Model):
    """Uploaded PDFs indexed for AI chat."""

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user        = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='pdf_documents')
    title       = models.CharField(max_length=500)
    file        = models.FileField(upload_to='pdfs/')
    file_size   = models.PositiveIntegerField()
    page_count  = models.PositiveIntegerField(default=0)
    is_indexed  = models.BooleanField(default=False)
    index_status = models.CharField(max_length=20, default='pending')  # pending, indexing, done, failed
    chroma_collection = models.CharField(max_length=255, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'pdf_documents'
        ordering = ['-uploaded_at']
