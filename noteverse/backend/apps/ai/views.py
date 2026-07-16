import logging

from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.notes.models import Note
from .models import AIConversation, AIMessage, Flashcard, PDFDocument, Quiz
from . import services

logger = logging.getLogger('apps.ai')


class AISummarizeView(APIView):
    """POST /api/v1/ai/summarize/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        note_id = request.data.get('note_id')
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            summary = services.summarize_note(note.content_text, model)
            return Response({'success': True, 'data': {'summary': summary}})
        except Exception as exc:
            logger.error('Summarize failed: %s', exc)
            return Response({'error': {'message': str(exc)}}, status=503)


class AIRewriteView(APIView):
    """POST /api/v1/ai/rewrite/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        note_id = request.data.get('note_id')
        style   = request.data.get('style', 'professional')
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            rewritten = services.rewrite_note(note.content_text, style, model)
            return Response({'success': True, 'data': {'rewritten': rewritten}})
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)


class AIExplainView(APIView):
    """POST /api/v1/ai/explain/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        note_id = request.data.get('note_id')
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            explanation = services.explain_concept(note.content_text, model)
            return Response({'success': True, 'data': {'explanation': explanation}})
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)


class AIGenerateTitleView(APIView):
    """POST /api/v1/ai/generate-title/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        note_id = request.data.get('note_id')
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            title = services.generate_title(note.content_text, model)
            return Response({'success': True, 'data': {'title': title}})
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)


class AIGenerateTagsView(APIView):
    """POST /api/v1/ai/generate-tags/"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        note_id = request.data.get('note_id')
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            tags = services.generate_tags(note.content_text, model)
            return Response({'success': True, 'data': {'tags': tags}})
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)


class AIChatViewSet(viewsets.ModelViewSet):
    """AI Chat (RAG) conversations."""
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return AIConversation.objects.filter(user=self.request.user)

    def list(self, request):
        qs = self.get_queryset()
        data = [{'id': str(c.id), 'title': c.title, 'updated_at': c.updated_at} for c in qs]
        return Response({'success': True, 'data': data})

    def retrieve(self, request, pk=None):
        conv = self.get_queryset().get(id=pk)
        messages = AIMessage.objects.filter(conversation=conv)
        data = {
            'id': str(conv.id),
            'title': conv.title,
            'messages': [
                {'role': m.role, 'content': m.content, 'sources': m.sources, 'created_at': m.created_at}
                for m in messages
            ],
        }
        return Response({'success': True, 'data': data})

    @action(detail=True, methods=['post'])
    def message(self, request, pk=None):
        conv  = self.get_queryset().get(id=pk)
        query = request.data.get('message', '').strip()
        model = request.data.get('model')
        if not query:
            return Response({'error': {'message': 'Message cannot be empty.'}}, status=400)

        # Save user message
        AIMessage.objects.create(conversation=conv, role='user', content=query)

        try:
            result = services.rag_chat(
                user_id=str(request.user.id),
                query=query,
                workspace_id=str(conv.workspace_id) if conv.workspace_id else None,
                model=model,
            )
            ai_msg = AIMessage.objects.create(
                conversation=conv,
                role='assistant',
                content=result['answer'],
                sources=result.get('sources', []),
            )
            conv.save()  # bumps updated_at
            return Response({'success': True, 'data': {
                'answer': result['answer'],
                'sources': result.get('sources', []),
                'message_id': str(ai_msg.id),
            }})
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)

    def create(self, request):
        workspace_id = request.data.get('workspace_id')
        conv = AIConversation.objects.create(
            user=request.user,
            workspace_id=workspace_id,
        )
        return Response({'success': True, 'data': {'id': str(conv.id), 'title': conv.title}}, status=201)


class AIFlashcardViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request):
        cards = Flashcard.objects.filter(user=request.user).select_related('note')
        data = [{'id': str(c.id), 'front': c.front, 'back': c.back, 'note_id': str(c.note_id)} for c in cards]
        return Response({'success': True, 'data': data})

    @action(detail=False, methods=['post'], url_path='generate')
    def generate(self, request):
        note_id = request.data.get('note_id')
        count   = request.data.get('count', 5)
        model   = request.data.get('model')
        try:
            note = Note.objects.get(id=note_id, workspace__members__user=request.user)
        except Note.DoesNotExist:
            return Response({'error': {'message': 'Note not found.'}}, status=404)

        try:
            cards_data = services.generate_flashcards(note.content_text, count, model)
            cards = [
                Flashcard.objects.create(note=note, user=request.user, front=c['front'], back=c['back'])
                for c in cards_data
            ]
            return Response({'success': True, 'data': [
                {'id': str(c.id), 'front': c.front, 'back': c.back} for c in cards
            ]}, status=201)
        except Exception as exc:
            return Response({'error': {'message': str(exc)}}, status=503)
