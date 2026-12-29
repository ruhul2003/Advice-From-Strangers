# Advice From Strangers — Backend

Minimal Node.js + Express REST API for **Advice From Strangers**.

## Setup

```bash
npm install
npm run dev
```

Runs on `http://localhost:5000` by default (configurable via `PORT` and `CORS_ORIGIN` in `.env`).

## Endpoints

- `GET /api/health` — Service health check
- `GET /api/categories` — List all 8 categories with discussion counts
- `GET /api/discussions` — List discussions (`?category=`, `?q=`, `?filter=trending|recent|most-discussed|unanswered`)
- `GET /api/discussions/:id` — Get discussion details and increment view count
- `POST /api/discussions` — Create an anonymous story
- `DELETE /api/discussions/:id` — Delete a discussion
- `POST /api/discussions/:id/helpful` — Vote story helpful
- `POST /api/discussions/:id/responses` — Add an advice response
- `POST /api/discussions/:id/responses/:responseId/helpful` — Vote response helpful
- `POST /api/discussions/:id/responses/:responseId/replies` — Reply to a response
- `POST /api/reports` — Submit a content report
