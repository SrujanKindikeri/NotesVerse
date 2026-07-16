# NoteVerse API Overview

Full interactive API documentation is available at `/api/docs/` (Swagger UI) and `/api/docs/redoc/` (ReDoc) when the backend is running.

## Authentication

All protected endpoints require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <access_token>
```

Obtain tokens via `POST /api/v1/auth/token/` and refresh via `POST /api/v1/auth/token/refresh/`.

## Response Format

All responses follow a consistent envelope:

```json
{
  "success": true,
  "data": { ... }
}
```

Errors:

```json
{
  "success": false,
  "error": {
    "code": "validation_error",
    "message": "Human-readable message",
    "status": 400,
    "details": { "field": ["error"] }
  }
}
```

## Pagination

List endpoints return paginated responses:

```json
{
  "count": 100,
  "next": "http://api/v1/notes/?page=2",
  "previous": null,
  "total_pages": 5,
  "current_page": 1,
  "results": [ ... ]
}
```

Use `?page=N&page_size=20` to paginate.
