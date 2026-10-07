> **Note:** the Go backend described below was removed and replaced by Next.js route handlers (`app/api/**`) + `lib/server/**`. HTTP routes and response shapes are unchanged; Go-specific file paths in this document are historical.

# ATTLAB API

Base URL (dev): `http://localhost:8080`

All responses are JSON. Errors follow:

```json
{
  "success": false,
  "error": { "code": "VALIDATION_ERROR", "message": "Project deadline is required" }
}
```

Auth: send `Authorization: Bearer <token>` for any endpoint marked
"Client" or "Staff" below. Tokens come from `POST /api/auth/login` and
are role-scoped — a client token gets `403 FORBIDDEN` on staff routes
and vice versa; no token gets `401 UNAUTHORIZED`.

Rate limits: a global 120 req/s per IP, and a stricter ~10/min on
`POST /api/auth/login` specifically. Exceeding either returns `429`
with code `RATE_LIMITED`. See `docs/ARCHITECTURE.md` § Trust & security.

## Public

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Service health check |
| GET | `/api/services` | List productised services (Print Lab / Visual Lab / Impact) |
| GET | `/api/projects` | List Work archive projects; optional `?category=` filter. Response includes `data` and the distinct `categories` present |
| GET | `/api/projects/:slug` | Single project by slug. Response includes `data` and up to 3 `related` projects (same category first) |
| POST | `/api/quote-requests` | Multipart form: submit a quote request (+ optional file uploads under `documents`). Resolves/creates the submitter's `Client` by email. `201` with `data`; `422` with `error.fields` on validation failure |
| GET | `/api/quote-requests/:id` | Fetch a submitted quote request by ID (used by the confirmation experience) |
| POST | `/api/auth/login` | Mock auth (§28) — email only, no password. Checks staff accounts first, then clients; issues a role-scoped bearer token. `404` if the email matches neither |
| POST | `/api/auth/logout` | Invalidates a session token |

## Client (requires a CLIENT-role token)

| Method | Path | Description |
|---|---|---|
| GET | `/api/auth/me` | Returns the authenticated `Client` |
| GET | `/api/portal/dashboard` | Pending/approved quote counts, live orders-in-production count, document count, up to 5 recent quotes |
| GET | `/api/portal/quotes` | All quotes belonging to the authenticated client |
| GET | `/api/portal/documents` | All documents uploaded across the client's quote requests |
| GET | `/api/portal/orders` | The client's own orders |
| GET | `/api/portal/orders/:id` | A single order, scoped to the client (404 if it belongs to someone else) |
| POST | `/api/quotes/:id/approve` | Requires ownership. Advances the quote through any remaining §23 steps to `APPROVED` and creates its `Order` (§24). Idempotent. `403` if not the caller's quote; `409` if not approvable |
| POST | `/api/quotes/:id/reject` | Requires ownership. Advances the quote to `REJECTED`. No order created |

## Staff (requires a STAFF or ADMIN-role token)

| Method | Path | Description |
|---|---|---|
| GET | `/api/auth/me-staff` | Returns the authenticated `StaffUser` |
| GET | `/api/clients/:id` | Fetch a `Client` by ID |
| POST | `/api/quote-requests/:id/convert` | Convert a submitted request into a DRAFT `Quote`. Idempotent |
| GET | `/api/quotes/:id` | Fetch a `Quote` by ID |
| GET | `/api/admin/quotes` | List every `Quote` |
| POST | `/api/quotes/:id/price` | Runs the quotation engine (§22) on a DRAFT quote — resolves products/pricing rules/delivery zone, computes line items/subtotal/tax/total, transitions DRAFT → SUBMITTED → UNDER_REVIEW → QUOTED, assigns `QUO-YYYY-NNNN` on first pricing. `409` if not priceable |
| POST | `/api/quotes/:id/send` | Explicit QUOTED → SENT transition (§29 "quote sending"). Optional — approve/reject walk through SENT/VIEWED automatically if skipped |
| GET | `/api/orders` | List every order |
| GET | `/api/orders/:id` | Fetch an order by ID, with its activity log |
| POST | `/api/orders/:id/advance` | Moves an order one step through the production lifecycle (§26), or to `CANCELLED`. `409` on an invalid/skipped transition |
| POST | `/api/orders/:id/documents` | Multipart upload (proofs, delivery notes), same conventions as quote-request uploads |
| GET | `/api/orders/:id/documents` | List an order's documents |
| GET | `/api/admin/overview` | Dashboard aggregate — open quotes, active orders, orders in production, deliveries this week, month-to-date revenue |
| GET | `/api/admin/clients` | List every `Client` |
| GET | `/api/admin/quote-requests` | List every `QuoteRequest` |
| GET | `/api/products` | List the product catalog |
| GET | `/api/pricing-rules` | List markup/rush rules per category |
| GET | `/api/delivery-zones` | List delivery zones and costs |

The API surface named in the original brief (§34) is complete as of
Milestone 09, with every previously-ungated staff action (flagged in
M05/M06/M08) now behind `RequireStaff`. This table is updated as each
milestone lands.
