# ─── NoteVerse Makefile ───────────────────────────────────────
# Usage: make <target>
# Run `make help` to see all available commands.

.PHONY: help dev prod down build logs shell migrate seed test lint format

COMPOSE     = docker compose
COMPOSE_PROD = docker compose -f docker-compose.prod.yml
BACKEND     = $(COMPOSE) exec backend
FRONTEND    = $(COMPOSE) exec frontend

help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# ── Development ───────────────────────────────────────────────
dev: ## Start all dev services
	$(COMPOSE) up --build -d
	@echo "✅ NoteVerse dev running:"
	@echo "   Frontend  → http://localhost:5173"
	@echo "   Backend   → http://localhost:8000"
	@echo "   API Docs  → http://localhost:8000/api/docs/"
	@echo "   Nginx     → http://localhost:80"

down: ## Stop all services
	$(COMPOSE) down

restart: ## Restart all services
	$(COMPOSE) restart

build: ## Rebuild all images
	$(COMPOSE) build --no-cache

logs: ## Tail logs for all services
	$(COMPOSE) logs -f

logs-backend: ## Tail backend logs only
	$(COMPOSE) logs -f backend

logs-celery: ## Tail celery logs only
	$(COMPOSE) logs -f celery

# ── Database ──────────────────────────────────────────────────
migrate: ## Run Django migrations
	$(BACKEND) python manage.py migrate

makemigrations: ## Create new migrations
	$(BACKEND) python manage.py makemigrations

seed: ## Create superuser
	$(BACKEND) python scripts/create_superuser.py

shell: ## Open Django shell
	$(BACKEND) python manage.py shell

dbshell: ## Open PostgreSQL shell
	$(COMPOSE) exec db psql -U noteverse_user -d noteverse_db

# ── AI ────────────────────────────────────────────────────────
pull-llama: ## Pull Llama 3 model into Ollama
	$(COMPOSE) exec ollama ollama pull llama3

pull-mistral: ## Pull Mistral model into Ollama
	$(COMPOSE) exec ollama ollama pull mistral

# ── Testing ───────────────────────────────────────────────────
test: ## Run backend tests
	$(BACKEND) python -m pytest --cov=apps --cov-report=term-missing -v

test-frontend: ## Run frontend type check
	$(FRONTEND) npm run type-check

# ── Code Quality ──────────────────────────────────────────────
lint: ## Lint backend (flake8 + mypy)
	$(BACKEND) flake8 apps core
	$(BACKEND) mypy apps core

format: ## Format backend (black + isort)
	$(BACKEND) black apps core
	$(BACKEND) isort apps core

lint-frontend: ## Lint frontend
	$(FRONTEND) npm run lint

format-frontend: ## Format frontend
	$(FRONTEND) npm run format

# ── Production ────────────────────────────────────────────────
prod: ## Start production services
	$(COMPOSE_PROD) up --build -d

prod-down: ## Stop production services
	$(COMPOSE_PROD) down

prod-logs: ## Tail production logs
	$(COMPOSE_PROD) logs -f

# ── Cleanup ───────────────────────────────────────────────────
clean: ## Remove containers and volumes (DESTRUCTIVE)
	$(COMPOSE) down -v --remove-orphans
