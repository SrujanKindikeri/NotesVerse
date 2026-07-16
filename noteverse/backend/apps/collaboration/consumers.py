"""
WebSocket consumer for real-time note collaboration.
"""
import json
import logging

from channels.db import database_sync_to_async
from channels.generic.websocket import AsyncWebsocketConsumer

logger = logging.getLogger('apps.collaboration')


class NoteCollaborationConsumer(AsyncWebsocketConsumer):
    """
    Handles real-time collaboration for a note.
    Clients join a group named after the note ID and broadcast changes.
    """

    async def connect(self):
        self.note_id   = self.scope['url_route']['kwargs']['note_id']
        self.room_name = f'note_{self.note_id}'
        user = self.scope.get('user')

        if not user or not user.is_authenticated:
            await self.close(code=4001)
            return

        await self.channel_layer.group_add(self.room_name, self.channel_name)
        await self.accept()

        # Announce presence
        await self.channel_layer.group_send(self.room_name, {
            'type':    'user.joined',
            'user_id': str(user.id),
            'username': user.username,
        })

    async def disconnect(self, close_code):
        user = self.scope.get('user')
        if hasattr(self, 'room_name'):
            if user and user.is_authenticated:
                await self.channel_layer.group_send(self.room_name, {
                    'type':    'user.left',
                    'user_id': str(user.id),
                    'username': user.username,
                })
            await self.channel_layer.group_discard(self.room_name, self.channel_name)

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
            event_type = data.get('type', 'content.change')

            await self.channel_layer.group_send(self.room_name, {
                'type':    event_type.replace('.', '_'),   # channels routing
                'sender':  self.channel_name,
                'payload': data.get('payload', {}),
            })
        except json.JSONDecodeError:
            logger.warning('Invalid JSON received from WebSocket client.')

    # ── Group message handlers ────────────────────────────────

    async def content_change(self, event):
        """Broadcast content changes to all clients except sender."""
        if event['sender'] != self.channel_name:
            await self.send(text_data=json.dumps({
                'type':    'content.change',
                'payload': event['payload'],
            }))

    async def cursor_move(self, event):
        if event['sender'] != self.channel_name:
            await self.send(text_data=json.dumps({
                'type':    'cursor.move',
                'payload': event['payload'],
            }))

    async def user_joined(self, event):
        await self.send(text_data=json.dumps({
            'type':     'user.joined',
            'user_id':  event['user_id'],
            'username': event['username'],
        }))

    async def user_left(self, event):
        await self.send(text_data=json.dumps({
            'type':     'user.left',
            'user_id':  event['user_id'],
            'username': event['username'],
        }))
