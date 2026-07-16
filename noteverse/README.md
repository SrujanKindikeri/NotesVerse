# NoteVerse

> **AI-Powered Knowledge Management Platform** — Your intelligent second brain.

NoteVerse is a production-ready, full-stack SaaS note-taking and knowledge management platform built with React 19, Django, and local AI powered by Ollama. It combines the organizational depth of Notion with the AI capabilities of cutting-edge language models, while keeping all your data private and local.

---

## Features

### Core Notes
- Rich text editor (TipTap) with Markdown, code blocks, tables, checklists, math equations, and more
- Workspaces → Notebooks → Folders → Notes hierarchy with drag-and-drop
- Auto-save, version history, favorites, archive, and trash
- Tags, attachments, cover images, and emoji

### AI (Powered by Ollama — 100% Local)
- **AI Summary** — Concise note summaries
- **AI Rewrite** — Professional, simpler, academic, shorter, or longer
- **AI Explain** — Concept explanations
- **AI Chat (RAG)** — Ask questions about your notes using Retrieval-Augmented Generation
- **PDF Chat** — Upload PDFs and ask questions
- **Flashcards** — Auto-generated from notes
- **Quiz Generator** — MCQ, True/False, Short Answer
- **Title & Tag Generator** — Auto-generate note titles and tags
- **OCR** — Extract text from images and handwritten notes
- **Voice Notes** — Speech-to-text via Whisper

### Search
- Keyword search, Semantic search (ChromaDB embeddings), and AI search
- Filter by date, tags, workspace

### Collaboration
- Real-time live editing via WebSocket
- Comments, mentions, and version history
- Workspace member management with role-based permissions

### Analytics
- Writing streaks, weekly/monthly activity charts
- AI usage stats, storage tracking, most-used tags

### Study Mode
- Flashcard review with spaced repetition
- Pomodoro timer
- Quiz sessions

### Security
- JWT authentication with refresh token rotation
- Google OAuth
- CSRF protection, rate limiting, input validation
- XSS protection via HTML sanitization

---

## Tech Stack

| Layer        | Technology                                         |
|--------------|----------------------------------------------------|
| Frontend     | React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui |
| State        | Zustand, TanStack Query                            |
| Editor       | TipTap 2                                           |
| Backend      | Django 5, Django REST Framework                    |
| Database     | PostgreSQL 17                                      |
| Cache/Queue  | Redis 7, Celery                                    |
| AI           | Ollama (Llama 3), LangChain, ChromaDB, Whisper     |
| OCR          | Tesseract                                          |
| Real-time    | Django Channels + WebSockets                       |
| Proxy        | Nginx                                              |
| Container    | Docker + Docker Compose                            |

---

## Project Structure

```
noteverse/
├── frontend/                  # React 19 + Vite
│   ├── src/
│   │   ├── app/               # Router
│   │   ├── components/
│   │   │   ├── ui/            # shadcn/ui base components
│   │   │   ├── layout/        # Sidebar, TopBar, layouts
│   │   │   └── common/        # Shared components
│   │   ├── features/          # Feature-sliced modules
│   │   │   ├── auth/
│   │   │   ├── notes/
│   │   │   ├── ai/
│   │   │   ├── dashboard/
│   │   │   ├── search/
│   │   │   ├── analytics/
│   │   │   ├── collaboration/
│   │   │   └── settings/
│   │   ├── pages/             # Route-level pages
│   │   ├── store/             # Zustand stores
│   │   ├── lib/               # Axios client
│   │   ├── types/             # TypeScript types
│   │   ├── hooks/             # Shared hooks
│   │   ├── utils/             # Helpers, constants
│   │   └── styles/            # Global CSS + design tokens
│   └── public/
│
├── backend/                   # Django 5
│   ├── noteverse/             # Django project config
│   │   └── settings/          # base / dev / prod
│   ├── apps/
│   │   ├── users/             # Custom user model + auth
│   │   ├── workspaces/        # Workspaces, notebooks, folders
│   │   ├── notes/             # Notes, tags, attachments
│   │   ├── ai/                # AI services, conversations, flashcards
│   │   ├── search/            # Keyword + semantic search
│   │   ├── analytics/         # Dashboard + activity stats
│   │   ├── notifications/     # Notification system
│   │   └── collaboration/     # WebSocket consumers
│   ├── api/v1/                # DRF router + URL config
│   ├── core/                  # Pagination, exceptions, middleware, permissions
│   ├── requirements/          # base / dev / prod
│   └── scripts/               # entrypoint.sh, create_superuser
│
├── nginx/                     # Reverse proxy config
├── docs/                      # API & architecture docs
├── docker-compose.yml         # Development
├── docker-compose.prod.yml    # Production
├── Makefile                   # Developer shortcuts
└── .env.example               # Environment variable template
```

---

## Installation

### Prerequisites

- **Docker** 24+ and **Docker Compose** v2
- **Node.js** 20+ (for local frontend dev only)
- **Python** 3.11+ (for local backend dev only)

### Quick Start (Docker)

```bash
# 1. Clone the repository
git clone https://github.com/your-org/noteverse.git
cd noteverse

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your values (SECRET_KEY is required)

# 3. Start all services
make dev

# 4. Pull Llama 3 AI model (first time only, ~4GB)
make pull-llama

# 5. Create admin user
make seed
```

Access the app:
- **App** → http://localhost:80
- **Frontend Dev** → http://localhost:5173
- **API** → http://localhost:8000/api/v1/
- **API Docs** → http://localhost:8000/api/docs/
- **Django Admin** → http://localhost:8000/django-admin/

---

## Docker Setup

| Service      | Port  | Description               |
|-------------|-------|---------------------------|
| nginx        | 80    | Reverse proxy             |
| frontend     | 5173  | React dev server          |
| backend      | 8000  | Django API                |
| db           | 5432  | PostgreSQL                |
| redis        | 6379  | Cache + task broker       |
| chromadb     | 8001  | Vector database           |
| ollama       | 11434 | Local AI model server     |
| celery       | —     | Background task worker    |
| celery-beat  | —     | Scheduled tasks           |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in all required values. Key variables:

| Variable            | Description                        | Required |
|---------------------|------------------------------------|----------|
| `SECRET_KEY`        | Django secret key                  | ✅       |
| `POSTGRES_PASSWORD` | PostgreSQL password                | ✅       |
| `GOOGLE_CLIENT_ID`  | Google OAuth app ID                | ⚠️ OAuth |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret             | ⚠️ OAuth |
| `OLLAMA_MODEL`      | AI model name (default: llama3)    | —        |
| `SENTRY_DSN`        | Sentry error tracking (prod only)  | —        |

---

## API Documentation

Interactive Swagger UI available at `/api/docs/` when the backend is running.

### Key Endpoints

```
POST   /api/v1/auth/register/
POST   /api/v1/auth/token/
POST   /api/v1/auth/token/refresh/
GET    /api/v1/auth/me/

GET    /api/v1/notes/
POST   /api/v1/notes/
GET    /api/v1/notes/{id}/
PATCH  /api/v1/notes/{id}/
DELETE /api/v1/notes/{id}/
POST   /api/v1/notes/{id}/favorite/
GET    /api/v1/notes/{id}/versions/

POST   /api/v1/ai/summarize/
POST   /api/v1/ai/rewrite/
POST   /api/v1/ai/explain/
POST   /api/v1/ai/generate-title/
POST   /api/v1/ai/generate-tags/
POST   /api/v1/ai/chat/{id}/message/
POST   /api/v1/ai/flashcards/generate/

GET    /api/v1/search/?q=query&type=semantic
GET    /api/v1/analytics/dashboard/
GET    /api/v1/notifications/
```

---

## Development Commands

```bash
make dev              # Start all services
make down             # Stop all services
make migrate          # Run database migrations
make makemigrations   # Create new migrations
make seed             # Create admin superuser
make shell            # Django interactive shell
make test             # Run test suite
make lint             # Lint backend code
make format           # Format backend code
make pull-llama       # Pull Llama 3 AI model
make logs             # Tail all service logs
make clean            # Remove all containers + volumes (DESTRUCTIVE)
```

---

## Deployment

```bash
# Production
cp .env.example .env
# Set DEBUG=False, strong SECRET_KEY, etc.

make prod
```

Production stack uses:
- Gunicorn with Uvicorn workers
- Whitenoise for static files
- Multi-stage Docker builds
- 2 backend replicas
- Security headers via Nginx

---

## License

MIT License. See [LICENSE](./LICENSE) for details.

---

*Built with ❤️ — NoteVerse Phase 1 scaffold complete.*
