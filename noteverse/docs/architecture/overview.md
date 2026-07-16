# NoteVerse Architecture Overview

## System Architecture

```
Browser
  │
  ▼
Nginx (port 80/443)
  ├── /api/*       → Django Backend (Gunicorn/Uvicorn)
  ├── /ws/*        → Django Channels (WebSocket)
  ├── /media/*     → Served directly from disk
  ├── /static/*    → Served directly from disk
  └── /*           → React SPA (Nginx static)

Django Backend
  ├── REST API (DRF)
  ├── WebSocket (Channels + Redis Channel Layer)
  ├── Celery Tasks (background AI, OCR, indexing)
  └── PostgreSQL + Redis

AI Stack
  ├── Ollama (LLM — Llama 3)
  ├── ChromaDB (vector store for embeddings)
  ├── Sentence Transformers (embeddings)
  └── Whisper (speech-to-text)
```

## Data Flow — AI Chat (RAG)

1. User sends a question
2. Backend retrieves top-K relevant note chunks from ChromaDB (semantic similarity)
3. Chunks are injected into the LangChain `RetrievalQA` chain as context
4. Ollama (Llama 3) generates an answer based *only* on the retrieved context
5. Sources (note IDs + titles) are returned alongside the answer

## Real-time Collaboration

- Each note editor connects to `ws/notes/{note_id}/`
- Django Channels groups all editors of the same note
- Content changes are broadcast to all group members except the sender
- Cursor positions are shared similarly

## Background Tasks (Celery)

- Note embedding indexing (after save)
- PDF processing and indexing
- Audio transcription (Whisper)
- OCR processing
- Email notifications
- Reminder delivery
