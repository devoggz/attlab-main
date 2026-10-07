> **Note:** the Go backend described below was removed and replaced by Next.js route handlers (`app/api/**`) + `lib/server/**`. HTTP routes and response shapes are unchanged; Go-specific file paths in this document are historical.

# ATTLAB Architecture

## Overview

ATTLAB is three products sharing one domain model:

1. **Public website** — sells confidence and taste
2. **Client portal** — makes ATTLAB trustworthy
3. **Internal admin/production system** — runs the business

## Layering

Frontend (Next.js) owns presentation, SEO, routing, and UI. It never
contains business logic and never talks to persistence directly.

```
React Component
      ↓
lib/api/* (typed fetch wrappers)
      ↓
Go HTTP API
```

Backend (Go) owns all domain and business logic:

```
HTTP Handler
      ↓
Application / Service Layer
      ↓
Domain Logic
      ↓
Repository Interface
      ↓
JSON Repository (→ Postgres Repository later)
```

Handlers contain no business logic — only request parsing, calling a
service, and writing a response. Services orchestrate domain logic and
call repositories through interfaces only, never touching files or SQL
directly. This means swapping `JsonServiceRepository` for
`PostgresServiceRepository` later requires no changes above the
repository layer.

## Persistence (current: JSON)

There is no database yet. `backend/data/**/*.json` holds flat JSON files,
read and written exclusively through repository implementations in
`backend/internal/repositories/`. The UI never reads or writes JSON
directly — only through `lib/api/*` → Go handlers → services →
repositories.

## Folder ownership

| Folder | Owns |
|---|---|
| `app/` | Routes, layouts, pages, route-level loading/error states |
| `components/` | Reusable UI and feature components |
| `lib/` | API clients, auth abstraction, validation, content, utilities |
| `types/` | Shared TypeScript types |
| `backend/cmd/server/` | Application entrypoint only — no business logic |
| `backend/internal/config/` | Configuration |
| `backend/internal/models/` | Domain/data structures |
| `backend/internal/handlers/` | HTTP transport only |
| `backend/internal/services/` | Application/business orchestration |
| `backend/internal/repositories/` | Repository interfaces + persistence |
| `backend/internal/{quotes,orders,production,documents,clients,projects,activity}/` | Domain-specific logic, populated by owning milestone |
| `backend/data/` | Temporary JSON persistence |

## Design principles

- **Scaffold-first**: Milestone 01 creates the complete architectural
  scaffold — folders, boundaries, foundation files — without
  implementing future milestones' features.
- **One repository, forever**: there is exactly one `attlab/` repo. No
  `-v2`, `-final`, or per-milestone duplicates.
- **No premature infrastructure**: no microservices, GraphQL, Redis,
  queues, or event buses unless a real requirement emerges.
- **Backend is the source of truth for pricing.** The frontend never
  calculates quote totals — it only displays what Go returns.

## Trust & security (§33)

**Auth.** Three roles — `CLIENT`, `STAFF`, `ADMIN` (§28) — via
`MockAuthProvider`: email-only login (no password, by design — it's an
explicit placeholder for a real provider later), checking seeded staff
accounts (`backend/data/staff/staff.json`) before clients. Every
route is explicitly public, client-gated (`RequireClient`), or
staff-gated (`RequireStaff`) in `cmd/server/main.go` — there's no
"ungated by omission" middle ground left as of Milestone 10. Both
middlewares check `session.Role`, not just whether a session resolves
to *something*, so a client token gets a clean `403` on staff routes
and vice versa, not a confusing `401` or worse, silent access.

**Ownership checks**, not just auth checks: `POST /api/quotes/:id/approve`
and `/reject` verify the session's `ClientID` matches the quote's
`ClientID` before mutating anything (`orders.ErrNotYourQuote` → `403`).
`GET /api/portal/orders/:id` returns `404` (not `403`) for another
client's order, so the response doesn't confirm the ID exists at all.

**Rate limiting** (`internal/handlers/ratelimit.go`): an in-memory,
per-IP token bucket behind a `RateLimiter` interface — swap in a
distributed limiter (Redis, an edge service) later without touching
call sites. A generous global limit (120 req/s) guards against request
floods; a stricter limit specifically on `POST /api/auth/login`
(~10/min) reduces email-enumeration risk on the one endpoint that
takes nothing but an email.

**Validation.** The backend re-validates everything the frontend
already validated — quote requests, pricing inputs, file types/sizes.
The frontend's Zod schemas (`lib/validation/*`) exist for UX, not as
the source of truth; `internal/validation/*` and each domain service's
own checks are.

**Known gaps, tracked for a future milestone:** no CSRF protection
(acceptable for a bearer-token API with no cookie-based auth, but
worth confirming again once a real auth provider replaces the mock
one); no audit trail beyond `ActivityEntry` (quote/order actions only
— login attempts aren't logged); Settings/Projects admin pages are
view-only (no write API to protect yet).

## Testing (§55)

Backend: `go test ./...` — 100+ tests covering pricing math (quantity,
markup, rush, delivery, tax, rounding, every invalid-input path), both
state machines (quote and order — every valid/invalid/terminal
transition), domain services (idempotency, ownership, cross-client
scoping), and the HTTP auth middleware itself (401/403 paths, not just
the underlying provider). Frontend: `npm run test` (Vitest + React
Testing Library) — validation schemas and component-level smoke tests.
Neither chases 100% coverage; both focus on what could actually break
a real quote, order, or account (§55's own framing).
