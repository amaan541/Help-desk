# HelpDesk Mini

Node.js + Express + MongoDB (Mongoose) implementation of HelpDesk Mini:
- Tickets with SLA timers
- Threaded comments
- Timeline (audit) logs
- Optimistic locking (versioning)
- Text search (title, description, latest comment)
- Pagination

## Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. `npm install`
3. `npm run dev` to start with nodemon, or `npm start`.

API endpoints:
- POST /api/tickets
- GET /api/tickets?limit=&offset=&q=&status=&assigneeId=
- GET /api/tickets/:id
- PATCH /api/tickets/:id
- POST /api/tickets/:id/comments
- GET /api/tickets/breached?mark=true

The repo includes a minimal frontend in `/public` with pages:
- /tickets
- /tickets/new
- /tickets/:id

Tests use Jest + supertest (basic coverage).
