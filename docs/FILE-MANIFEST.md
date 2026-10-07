> **Note:** the Go backend described below was removed and replaced by Next.js route handlers (`app/api/**`) + `lib/server/**`. HTTP routes and response shapes are unchanged; Go-specific file paths in this document are historical.

# File Manifest

Permanent map of the ATTLAB codebase. Every milestone updates this file.

Status legend: PLANNED · CREATED · ACTIVE · MODIFIED · DEPRECATED

## Frontend

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `app/layout.tsx` | Root layout — metadata, header/footer wiring | 01 | Active |
| `app/page.tsx` | Homepage (foundation placeholder — full editorial version in M02) | 01 | Active |
| `app/not-found.tsx` | 404 page | 01 | Active |
| `app/loading.tsx` | Global loading state | 01 | Active |
| `app/globals.css` | ATTLAB design system (palette, type scale, `.att-*` classes) | 01 | Active |
| `components/layout/AttHeader.tsx` | Global header/nav | 01 | Active |
| `components/layout/AttFooter.tsx` | Global footer | 01 | Active |
| `components/layout/AttContainer.tsx` | Max-width container primitive | 01 | Active |
| `components/layout/AttSection.tsx` | Vertical section spacing primitive | 01 | Active |
| `components/navigation/nav-links.ts` | Primary nav config | 01 | Active |
| `components/buttons/AttButton.tsx` | Primary/secondary button (link or button) | 01 | Active |
| `components/cards/AttCard.tsx` | Base surface card | 01 | Active |
| `components/typography/AttSpec.tsx` | Technical spec label/value pair | 01 | Active |
| `components/typography/AttPageHeader.tsx` | Page-level header | 01 | Active |
| `components/typography/AttSectionHeader.tsx` | Section-level header | 01 | Active |
| `components/status/AttBadge.tsx` | Generic badge | 01 | Active |
| `components/status/AttStatus.tsx` | Quote/order status pill | 01 | Active |
| `lib/api/client.ts` | Base fetch wrapper for the Go API (`apiRequest`, `ApiError`) | 01 | Active |
| `lib/utils/cn.ts` | `clsx` + `tailwind-merge` helper | 01 | Active |
| `lib/constants/routes.ts` | Route path constants | 01 | Active |
| `types/common.ts` | Shared `Role`, `QuoteStatus`, `OrderStatus`, `ServiceDivision` types | 01 | Active |
| `.env.example` | Documented environment variables | 01 | Active |

Route directories scaffolded but not yet implemented (empty, `.gitkeep`,
populated in their owning milestone): `app/(site)/{work,print-lab,visual-lab,impact,about,contact,request-a-quote}`,
`app/login`, `app/portal/**`, `app/admin/**`, `app/api`.

Component directories scaffolded, not yet populated:
`components/{media,services,projects,forms,quotes,orders,portal,admin,dashboard,tables,documents,ui}`.

## Backend

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/cmd/server/main.go` | Entrypoint — wires config/repositories/services/handlers | 01 | Active |
| `backend/internal/config/config.go` | Env-based configuration | 01 | Active |
| `backend/internal/models/models.go` | `Service` model + `ServiceDivision` | 01 | Active |
| `backend/internal/repositories/service_repository.go` | `ServiceRepository` interface | 01 | Active |
| `backend/internal/repositories/json_service_repository.go` | JSON-backed implementation | 01 | Active |
| `backend/internal/services/service_service.go` | Service orchestration layer | 01 | Active |
| `backend/internal/handlers/health_handler.go` | `GET /api/health` + JSON response helpers | 01 | Active |
| `backend/internal/handlers/service_handler.go` | `GET /api/services` | 01 | Active |
| `backend/internal/handlers/middleware.go` | CORS + request logging middleware | 01 | Active |
| `backend/data/services/services.json` | Seed service data | 01 | Active |
| `backend/tests/service_repository_test.go` | Repository tests | 01 | Active |
| `backend/go.mod` | Go module definition | 01 | Active |

Backend domain directories scaffolded, not yet populated (owning
milestone in parentheses): `backend/internal/quotes` (05/06),
`backend/internal/orders` (08), `backend/internal/production` (08),
`backend/internal/documents` (07), `backend/internal/clients` (05),
`backend/internal/projects` (03), `backend/internal/activity` (10),
`backend/internal/validation` (05), `backend/storage` (04).
`backend/data/{clients,projects,products,quotes,orders,documents,activity}`
scaffolded empty.

## Docs

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `README.md` | Project overview + quickstart | 01 | Active |
| `docs/ARCHITECTURE.md` | System architecture and layering | 01 | Active |
| `docs/API.md` | API reference (implemented + planned) | 01 | Active |
| `docs/DEVELOPMENT.md` | Local dev workflow, checks, conventions | 01 | Active |
| `docs/MILESTONES.md` | Milestone roadmap and status | 01 | Active |
| `docs/FILE-MANIFEST.md` | This file | 01 | Active |

## Milestone 02 — Public Website

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `app/page.tsx` | Full editorial homepage (hero, intro, Print Lab, Visual Lab, Impact, Work, CTA) | 02 | Modified |
| `app/(site)/print-lab/page.tsx` | Print Lab page | 02 | Active |
| `app/(site)/visual-lab/page.tsx` | Visual Lab page | 02 | Active |
| `app/(site)/impact/page.tsx` | ATTLAB for Impact page | 02 | Active |
| `app/(site)/about/page.tsx` | About page | 02 | Active |
| `app/(site)/contact/page.tsx` | Contact page | 02 | Active |
| `app/(site)/work/page.tsx` | Work archive foundation (static project grid) | 02 | Active |
| `app/(site)/request-a-quote/page.tsx` | Placeholder — full flow ships in Milestone 04 | 02 | Active (placeholder) |
| `app/login/page.tsx` | Placeholder — mock auth/portal ship in Milestone 07 | 02 | Active (placeholder) |
| `lib/content/services.ts` | Static Print Lab / Visual Lab / Impact service content | 02 | Active |
| `lib/content/projects.ts` | Work archive foundation — typed `Project` content (fictional Kenyan clients) | 02 | Active |
| `components/services/AttServiceCard.tsx` | Service group card | 02 | Active |
| `components/projects/AttProjectCard.tsx` | Project case-study card | 02 | Active |

Note: `request-a-quote` and `login` are intentionally minimal — they exist
so header/footer nav links resolve, not as their milestone's real
implementation. Do not extend them ahead of Milestones 04/07.

## Milestone 03 — Project Archive

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/project.go` | `Project`, `Spec`, `Plate` domain models | 03 | Active |
| `backend/internal/repositories/project_repository.go` | `ProjectRepository` interface | 03 | Active |
| `backend/internal/repositories/json_project_repository.go` | JSON-backed implementation | 03 | Active |
| `backend/internal/projects/project_service.go` | Category filtering, related-project selection, category listing | 03 | Active |
| `backend/internal/handlers/project_handler.go` | `GET /api/projects`, `GET /api/projects/:slug` | 03 | Active |
| `backend/data/projects/projects.json` | Seed project data (6 fictional Kenyan-client case studies) | 03 | Active |
| `backend/tests/project_service_test.go` | Domain service tests (filtering, related, 404, distinct categories) | 03 | Active |
| `backend/cmd/server/main.go` | Wired project repo/service/handler + routes | 03 | Modified |
| `types/project.ts` | Shared `Project`/`Spec`/`Plate` types mirroring the Go model | 03 | Active |
| `lib/api/projects.ts` | `getProjects()`, `getProject()` — typed fetch wrappers | 03 | Active |
| `components/projects/AttCategoryFilter.tsx` | Category filter pills for `/work` | 03 | Active |
| `components/projects/AttProjectGallery.tsx` | Gallery as production plates (caption + spec), not stock photos | 03 | Active |
| `components/projects/AttRelatedProjects.tsx` | Related-projects section | 03 | Active |
| `components/projects/AttProjectCard.tsx` | Now links to `/work/[slug]`; uses backend `specifications` field | 03 | Modified |
| `app/(site)/work/page.tsx` | Rewritten to fetch from the API with `?category=` filtering (`force-dynamic`) | 03 | Modified |
| `app/(site)/work/[slug]/page.tsx` | Project detail page — brief, approach, production, spec sheet, gallery, related projects, 404 via `notFound()` | 03 | Active |
| `app/page.tsx` | Homepage now fetches featured projects from the API instead of static content | 03 | Modified |

**FILES REMOVED:** `lib/content/projects.ts` — superseded by the Go-backed
`ProjectRepository`; the Work archive is now backend-authoritative.

## Milestone 04 — Quote Request

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/quote_request.go` | `QuoteRequest`, `DocumentRef`, `WhatAreWeMakingOptions` | 04 | Active |
| `backend/storage/storage.go` | Storage interface, allowed extensions, max file size | 04 | Active |
| `backend/storage/local_storage.go` | Local-disk `Storage` implementation (namespace/filename) | 04 | Active |
| `backend/internal/repositories/quote_request_repository.go` | `QuoteRequestRepository` interface — atomic `CreateWithNextNumber` | 04 | Active |
| `backend/internal/repositories/json_quote_request_repository.go` | JSON-backed implementation | 04 | Active |
| `backend/internal/validation/quote_request.go` | Backend field validation (source of truth, not the frontend) | 04 | Active |
| `backend/internal/quoterequests/quote_request_service.go` | Submit orchestration — validate, assign ID/number, persist | 04 | Active |
| `backend/internal/handlers/quote_request_handler.go` | `POST /api/quote-requests` (multipart), `GET /api/quote-requests/:id` | 04 | Active |
| `backend/tests/quote_request_service_test.go` | Validation, sequential numbering, retrieval tests | 04 | Active |
| `backend/internal/config/config.go` | Added `UploadsDir` | 04 | Modified |
| `backend/cmd/server/main.go` | Wired quote-request repo/service/storage/handler + routes | 04 | Modified |
| `types/quote-request.ts` | Shared `QuoteRequest`/`DocumentRef` types + making-options constant | 04 | Active |
| `lib/api/quote-requests.ts` | `submitQuoteRequest()` (FormData, bypasses JSON `apiRequest`), `getQuoteRequest()` | 04 | Active |
| `lib/validation/quote-request.ts` | Zod schema mirroring backend validation (UX only) | 04 | Active |
| `components/forms/AttFileUpload.tsx` | File picker/list primitive — type/size guardrails client-side | 04 | Active |
| `components/quotes/AttQuoteStepIndicator.tsx` | Step progress indicator | 04 | Active |
| `components/quotes/AttQuoteRequestForm.tsx` | 5-step wizard (What → Details → Brief → Review → Confirmation) | 04 | Active |
| `app/(site)/request-a-quote/page.tsx` | Real quote request flow, replacing the M02 placeholder | 04 | Modified |
| `.gitignore` | Excludes `backend/storage/uploads/` | 04 | Modified |

## Milestone 05 — Go Domain

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/client.go` | `Client` domain model | 05 | Active |
| `backend/internal/models/quote.go` | `Quote`, `QuoteItem` domain models (DRAFT-only; pricing/state machine in M06) | 05 | Active |
| `backend/internal/repositories/client_repository.go` + `json_client_repository.go` | `ClientRepository` interface + JSON implementation (dedup by email) | 05 | Active |
| `backend/internal/repositories/quote_repository.go` + `json_quote_repository.go` | `QuoteRepository` interface + JSON implementation | 05 | Active |
| `backend/internal/clients/client_service.go` | `FindOrCreate` — dedupes clients by email (case-insensitive) | 05 | Active |
| `backend/internal/quotes/quote_service.go` | `ConvertRequest` — idempotent QuoteRequest → DRAFT Quote conversion, resolving the Client | 05 | Active |
| `backend/internal/handlers/client_handler.go` | `GET /api/clients/:id` | 05 | Active |
| `backend/internal/handlers/quote_handler.go` | `GET /api/quotes/:id`, `POST /api/quote-requests/:id/convert` | 05 | Active |
| `backend/tests/client_service_test.go` | Client dedup/creation/not-found tests | 05 | Active |
| `backend/tests/quote_service_test.go` | Conversion, idempotency, not-found tests | 05 | Active |
| `backend/internal/handlers/middleware.go` | Structured request logging (method/path/status/duration/request-id) via `statusCapturingWriter` | 05 | Modified |
| `backend/cmd/server/main.go` | Wired client/quote repos/services/handlers + routes | 05 | Modified |
| `docs/API.md` | Documented new endpoints; removed a stale M04 "planned" duplicate row | 05 | Modified |

**Note on `POST /api/quote-requests/:id/convert`:** this is a domain
action, not yet gated behind staff auth (that lands with the Admin
system in M09) — anyone with a request ID can trigger conversion today.
Acceptable for now since it's idempotent and creates no pricing
commitment; revisit access control in M09.

## Milestone 06 — Quotation Engine

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/product.go` | `Product`, `PricingRule`, `DeliveryZone` models | 06 | Active |
| `backend/internal/models/quote.go` | Extended `Quote`/`QuoteItem` with full pricing fields; added `AdditionalCosts` | 06 | Modified |
| `backend/internal/repositories/product_repository.go` + `json_product_repository.go` | `ProductRepository` interface + JSON implementation | 06 | Active |
| `backend/internal/repositories/pricing_rule_repository.go` + `json_pricing_rule_repository.go` | `PricingRuleRepository` interface + JSON implementation | 06 | Active |
| `backend/internal/repositories/delivery_zone_repository.go` + `json_delivery_zone_repository.go` | `DeliveryZoneRepository` interface + JSON implementation | 06 | Active |
| `backend/internal/repositories/quote_repository.go` + `json_quote_repository.go` | Added atomic `Update(id, mutate)` — single-locked read-mutate-write for status/pricing changes | 06 | Modified |
| `backend/internal/pricing/pricing.go` | Pure quotation calculation engine (§22) — quantity × unit cost, markup, rush multiplier, additional costs, delivery, 16% VAT, round-half-up to 2dp | 06 | Active |
| `backend/internal/quotes/state_machine.go` | Full 10-state quote lifecycle (§23) — transition map, `CanTransition`, `Transition`, `IsTerminal` | 06 | Active |
| `backend/internal/quotes/quote_service.go` | Added `Price()` — resolves products/rules/zone, runs the engine, atomically transitions DRAFT→SUBMITTED→UNDER_REVIEW→QUOTED, assigns `QUO-YYYY-NNNN` | 06 | Modified |
| `backend/internal/handlers/quote_handler.go` | Added `POST /api/quotes/:id/price` with per-error-type status codes | 06 | Modified |
| `backend/cmd/server/main.go` | Wired product/pricing-rule/delivery-zone repos + `/price` route | 06 | Modified |
| `backend/data/products/products.json` | Seed products (stationery, publications, campaign, photography, film) | 06 | Active |
| `backend/data/products/pricing-rules.json` | Seed markup/rush rules per category | 06 | Active |
| `backend/data/products/delivery-zones.json` | Seed delivery zones (Nairobi, major towns, countrywide, pickup) | 06 | Active |
| `backend/tests/pricing_test.go` | 17 tests — quantity, markup, rush, additional costs, delivery, tax, rounding, invalid inputs | 06 | Active |
| `backend/tests/state_machine_test.go` | Exhaustive valid/invalid transition tests, terminal-state checks | 06 | Active |
| `backend/tests/quote_pricing_service_test.go` | Integration tests — happy path, double-pricing rejection, unknown product/zone, sequential quote numbers | 06 | Active |
| `backend/tests/quote_service_test.go` | Updated constructor call for the new `QuoteService` signature | 06 | Modified |

**Design notes:** Tax rate (16% VAT) is a named constant in
`internal/pricing`, not a repository — flagged as the one spot to
revisit if multi-jurisdiction tax is ever needed. Rush pricing
multiplies the rush multiplier on top of the markup multiplier at the
line-item level, per product category. `POST /api/quotes/:id/price` has
no staff-auth gate yet, same caveat as `/convert` from M05 — revisit in
M09.

## Milestone 07 — Client Portal

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/session.go` | `Session`, `Role` (CLIENT/STAFF/ADMIN — only CLIENT wired up) | 07 | Active |
| `backend/internal/auth/mock_provider.go` | `MockAuthProvider` (§28) — email-only login, in-memory bearer sessions (7-day TTL), behind `AuthProvider` interface | 07 | Active |
| `backend/internal/auth/middleware.go` | `RequireClient` — validates bearer token, injects `Client` into request context | 07 | Active |
| `backend/internal/handlers/auth_handler.go` | `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` | 07 | Active |
| `backend/internal/portal/portal_service.go` | Client-scoped aggregation — dashboard summary, quotes, documents (joined from quote-request uploads) | 07 | Active |
| `backend/internal/handlers/portal_handler.go` | `GET /api/portal/{dashboard,quotes,documents}`, all behind `RequireClient` | 07 | Active |
| `backend/internal/quoterequests/quote_request_service.go` | **Bug fix**: now resolves/creates the `Client` on `Submit()`, not just at quote-conversion time — otherwise a person couldn't log into the portal right after submitting a brief, contradicting the login page's own copy | 07 | Modified |
| `backend/internal/models/quote_request.go` | Added `ClientID` field | 07 | Modified |
| `backend/cmd/server/main.go` | Wired auth/portal routes; reordered client construction ahead of quote-requests | 07 | Modified |
| `backend/tests/auth_test.go` | Login (known/unknown/case-insensitive email), token validation, logout, distinct tokens per user | 07 | Active |
| `backend/tests/portal_service_test.go` | Dashboard empty-state, pending-quote counting, per-client scoping, document aggregation | 07 | Active |
| `backend/tests/quote_request_service_test.go` | Updated constructor call; added Client-resolution and dedup tests | 07 | Modified |
| `types/auth.ts`, `types/portal.ts`, `types/quote.ts` | Shared `Client`/`AuthSession`/`Dashboard`/`PortalDocument`/`Quote` types | 07 | Active |
| `lib/auth/session.ts` | Browser session storage (localStorage) for the mock-auth token | 07 | Active |
| `lib/api/auth.ts`, `lib/api/portal.ts` | Frontend API clients for login/logout and portal data | 07 | Active |
| `components/portal/PortalContext.tsx` | `PortalProvider`/`usePortal()` — auth guard + redirect, session context for all portal pages | 07 | Active |
| `components/portal/AttPortalNav.tsx` | Portal sidebar/nav with active-route highlighting and sign-out | 07 | Active |
| `components/dashboard/AttDashboardCard.tsx` | Summary stat card | 07 | Active |
| `components/orders/AttOrderTimeline.tsx` | Order tracking timeline (§26) — built now, ready for M08 to wire real data in | 07 | Active |
| `components/status/AttEmptyState.tsx` | Reusable empty-state block | 07 | Active |
| `app/login/page.tsx` | Real mock-auth login form, replacing the M02 placeholder | 07 | Modified |
| `app/portal/layout.tsx` | Wraps `/portal/*` in `PortalProvider` + `AttPortalNav` | 07 | Active |
| `app/portal/page.tsx` | Dashboard — stat cards + recent quotes | 07 | Active |
| `app/portal/quotes/page.tsx` | Full quote list with pricing once QUOTED | 07 | Active |
| `app/portal/orders/page.tsx` | Honest empty state — Order domain ships in M08 | 07 | Active |
| `app/portal/documents/page.tsx` | Documents aggregated across the client's quote requests | 07 | Active |
| `app/portal/profile/page.tsx` | Read-only client details (no `PATCH /api/clients/:id` yet) | 07 | Active |

**Design notes:** The portal is deliberately client-side rendered — auth
lives in `localStorage` and all portal pages fetch their own data from
the Go API using the stored bearer token, rather than mixing
localStorage-based auth into Next.js Server Components. This matches
the brief's own framing of mock auth as a placeholder to be swapped
wholesale later (§28) — see `docs/DEVELOPMENT.md` if `next/font`-style
SSR auth is ever wanted instead. `/portal/profile` is read-only by
design; editing is a reasonable follow-up once there's a `PATCH`
endpoint.

## Milestone 08 — Order Management

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/order.go` | `Order` model — carries items/total over from its Quote | 08 | Active |
| `backend/internal/models/activity.go` | `ActivityEntry` — append-only audit trail (§33) | 08 | Active |
| `backend/internal/repositories/order_repository.go` + `json_order_repository.go` | `OrderRepository` interface + JSON implementation, atomic `Update(id, mutate)` | 08 | Active |
| `backend/internal/repositories/activity_repository.go` + `json_activity_repository.go` | `ActivityRepository` interface + JSON implementation (append + list-by-entity) | 08 | Active |
| `backend/internal/orders/state_machine.go` | Order lifecycle (§26) — 8-step linear sequence + `CANCELLED` from any non-terminal state | 08 | Active |
| `backend/internal/orders/order_service.go` | `ApproveQuote`/`RejectQuote` (walks the quote through any remaining §23 steps, ownership-checked), `Advance` (production lifecycle), `AddDocument`, activity logging | 08 | Active |
| `backend/internal/handlers/order_handler.go` | `GET /api/orders`, `GET /api/orders/:id`, `POST /api/orders/:id/advance`, `POST/GET /api/orders/:id/documents`, `GET /api/portal/orders[/:id]`, and `Approve`/`Reject` (mounted on `/api/quotes/:id/approve|reject`) | 08 | Active |
| `backend/internal/portal/portal_service.go` | `OrdersInProduction` now computed from real order data instead of hardcoded 0 | 08 | Modified |
| `backend/cmd/server/main.go` | Wired order routes; reordered `orderRepo`/`activityRepo` ahead of `portalSvc` | 08 | Modified |
| `backend/tests/order_state_machine_test.go` | Forward transitions, cancellation, skip/backward rejection, terminal states, "completed can't be cancelled" | 08 | Active |
| `backend/tests/order_service_test.go` | Approval creates order, idempotency, ownership checks, unknown quote/order, approve-then-reject conflict, lifecycle advance + skip rejection, client-scoped listing, documents, activity | 08 | Active |
| `backend/tests/portal_service_test.go` | Fixed constructor call; added `OrdersInProduction` counting test | 08 | Modified |
| `types/order.ts` | Shared `Order`/`OrderStatus` types + `ORDER_STEP_INDEX` for the timeline | 08 | Active |
| `lib/api/orders.ts` | `approveQuote`, `rejectQuote`, `getPortalOrders`, `getPortalOrder` | 08 | Active |
| `app/portal/quotes/page.tsx` | Added Approve/Decline actions for actionable quotes (QUOTED/SENT/VIEWED) | 08 | Modified |
| `app/portal/orders/page.tsx` | Replaced the M07 empty-state placeholder with a real, linked order list | 08 | Modified |
| `app/portal/orders/[id]/page.tsx` | Order detail — `AttOrderTimeline` wired to real status, documents list | 08 | Active |

**Design notes:** Approve/reject walk the quote through whichever of
`QUOTED → SENT → VIEWED → APPROVED/REJECTED` remain from its current
status in one atomic action, rather than requiring a separate "send"
step — Admin's manual quote-sending UI (M09) can call the individual
transitions later without changing this. `/api/orders`,
`/api/orders/:id/advance`, and the document endpoints have no
staff-auth gate yet, consistent with the `/convert` (M05) and `/price`
(M06) caveats — all flagged together for M09. Order numbers
(`ORD-YYYY-NNNN`) are assigned at creation (unlike quote numbers, which
wait for first pricing) since there's no separate "order pricing pass."

## Milestone 09 — Admin

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/models/staff.go` | `StaffUser` model (STAFF/ADMIN roles) | 09 | Active |
| `backend/internal/repositories/staff_repository.go` + `json_staff_repository.go` | Read-only `StaffRepository` — staff accounts are seeded, no signup flow | 09 | Active |
| `backend/data/staff/staff.json` | Seed staff accounts (`admin@attlab.studio`, `studio@attlab.studio`) | 09 | Active |
| `backend/internal/models/session.go` | Added `StaffID` field to `Session` | 09 | Modified |
| `backend/internal/auth/mock_provider.go` | Rewritten — `Login` checks staff accounts first, then clients; returns a unified `Identity{Client, Staff}` | 09 | Modified |
| `backend/internal/auth/middleware.go` | Added `RequireStaff`; both middlewares now check `session.Role` (defense in depth, not just identity resolution) | 09 | Modified |
| `backend/internal/handlers/auth_handler.go` | `Login` returns whichever identity matched; added `MeStaff` | 09 | Modified |
| `backend/internal/clients/client_service.go` | Added `List()` | 09 | Modified |
| `backend/internal/quoterequests/quote_request_service.go` | Added `List()` | 09 | Modified |
| `backend/internal/quotes/quote_service.go` | Added `List()` and `Send()` (explicit QUOTED→SENT, §29 "quote sending") | 09 | Modified |
| `backend/internal/handlers/quote_handler.go` | Added `Send`, `List` handlers | 09 | Modified |
| `backend/internal/handlers/catalog_handler.go` | `GET /api/{products,pricing-rules,delivery-zones}` — staff-only catalog listing | 09 | Active |
| `backend/internal/admin/admin_service.go` | `Overview()` — cross-client aggregation (open quotes, active/in-production orders, deliveries this week, month-to-date revenue) | 09 | Active |
| `backend/internal/handlers/admin_handler.go` | `GET /api/admin/{overview,clients,quote-requests}` | 09 | Active |
| `backend/cmd/server/main.go` | Full rewrite — every route now explicitly public/client/staff; closes the "no staff-auth gate yet" caveats flagged since M05 on convert/price, and since M08 on orders/clients | 09 | Modified |
| `backend/tests/auth_test.go` | Rewritten for the two-repo constructor + `Identity`; added staff-login and staff-precedence-over-client tests | 09 | Modified |
| `backend/tests/admin_service_test.go` | Overview aggregation tests (empty state, cross-client counting) | 09 | Active |
| `backend/tests/quote_pricing_service_test.go` | Added `Send()` tests | 09 | Modified |
| `types/staff.ts`, `types/admin.ts` | `StaffUser`/`StaffSession`, `Overview`/`Product`/`PricingRule`/`DeliveryZone` | 09 | Active |
| `lib/auth/adminSession.ts` | Separate localStorage key from the client portal session, so someone can be signed into both | 09 | Active |
| `lib/api/admin.ts` | Full admin API client — login, overview, clients, quote-requests, quotes, orders, catalog, convert/price/send/advance | 09 | Active |
| `components/admin/AdminContext.tsx` + `AttAdminNav.tsx` | Staff auth guard + nav, mirroring `PortalContext`/`AttPortalNav` | 09 | Active |
| `app/admin/login/page.tsx` | Staff login (outside the guarded route group so it doesn't redirect-loop) | 09 | Active |
| `app/admin/(dashboard)/layout.tsx` | Route group wrapping every protected admin page in `AdminProvider` + nav | 09 | Active |
| `app/admin/(dashboard)/page.tsx` | Overview dashboard | 09 | Active |
| `app/admin/(dashboard)/quotes/page.tsx` | Quote requests list + convert action; quotes list with an inline single-line quote builder (product/quantity/delivery zone → price) and send action | 09 | Active |
| `app/admin/(dashboard)/clients/page.tsx` | Client list | 09 | Active |
| `app/admin/(dashboard)/orders/page.tsx` | Order list with a one-click "advance to next status" action | 09 | Active |
| `app/admin/(dashboard)/production/page.tsx` | Kanban board (§29) — 6 columns, NEW mapped to ORDER_RECEIVED | 09 | Active |
| `app/admin/(dashboard)/projects/page.tsx` | View-only Work archive (reuses the public projects API — no client-scoping needed) | 09 | Active |
| `app/admin/(dashboard)/documents/page.tsx` | All quote-request documents aggregated across every client | 09 | Active |
| `app/admin/(dashboard)/settings/page.tsx` | Read-only pricing catalog (tax rate, rules, delivery zones, products) | 09 | Active |

**FILES REMOVED:** empty scaffold directories
`app/admin/{clients,documents,orders,production,projects,quotes,settings}`
(with only `.gitkeep`) — superseded by their real implementations under
`app/admin/(dashboard)/`.

**Design notes:** The quote builder is intentionally a single-line
form (one product/quantity per price call) rather than a full dynamic
multi-line builder — `POST /api/quotes/:id/price` already accepts
multiple lines, so a richer UI can be layered on later without any
backend change. Admin/client sessions use separate `localStorage` keys
so one browser can hold both at once. Settings and Projects are
view-only — there's no catalog-editing or CMS API yet; flagged as
reasonable follow-ups, not gaps in this milestone's scope.

## Milestone 10 — Trust + Polish

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/internal/handlers/ratelimit.go` | `RateLimiter` interface + in-memory token-bucket implementation, `RateLimit` middleware (§33) | 10 | Active |
| `backend/cmd/server/main.go` | Wired global + login-specific rate limiting | 10 | Modified |
| `backend/tests/ratelimit_test.go` | Capacity, refill-over-time, independent keys, middleware 429 response | 10 | Active |
| `backend/tests/auth_middleware_test.go` | HTTP-level `RequireClient`/`RequireStaff` tests (401/403/200 paths) — previously only exercised via live curl, not Go tests | 10 | Active |
| `components/admin/AttActivityFeed.tsx` | Renders an `ActivityEntry[]` audit trail | 10 | Active |
| `app/admin/(dashboard)/orders/[id]/page.tsx` | Admin order detail — timeline, advance action, activity feed (closes the "no way to see per-order activity" gap) | 10 | Active |
| `app/admin/(dashboard)/orders/page.tsx` | Order numbers now link to the detail page | 10 | Modified |
| `lib/api/admin.ts` | Added `getAdminOrder()` (order + activity) | 10 | Modified |
| `types/admin.ts` | Added `ActivityEntry` | 10 | Modified |
| `app/sitemap.ts`, `app/robots.ts` | Static-route sitemap; robots disallowing `/portal`, `/admin`, `/login` | 10 | Active |
| `app/layout.tsx` | Added canonical URL, Organization JSON-LD, and a skip-to-content link | 10 | Modified |
| `app/globals.css` | `.att-skip-link` styles (visually hidden until focused) | 10 | Modified |
| `vitest.config.mts`, `tests/setup.ts` | Frontend test runner config (jsdom + RTL cleanup) | 10 | Active |
| `tests/forms/quote-request-validation.test.ts` | Zod schema validation tests | 10 | Active |
| `tests/components/cn.test.ts`, `AttStatus.test.tsx`, `AttEmptyState.test.tsx` | Utility and component smoke tests | 10 | Active |
| `package.json` | Added `test` script and Vitest/RTL devDependencies | 10 | Modified |
| `tsconfig.json` | Excluded `vitest.config.mts` (cross-package Vite type conflict, config-file-only) | 10 | Modified |
| `docs/ARCHITECTURE.md` | Added "Trust & security" and "Testing" sections | 10 | Modified |
| `docs/DEVELOPMENT.md` | Added `npm run test` to the check list; documented the Vitest config quirk | 10 | Modified |
| `docs/API.md` | Documented rate limits | 10 | Modified |

**Scope notes — what this milestone did and didn't do:** Loading/empty
states were already broadly consistent from M07–M09 (`AttEmptyState`
used throughout); this milestone's highest-value additions were the
rate limiter (a named §33 requirement that was genuinely missing),
HTTP-level auth middleware tests (previously only verified by hand via
curl), the admin order detail/activity page (closing a real "staff
can't see what happened to an order" gap), and first-time frontend
test coverage. SEO got the concrete, checkable pieces (sitemap, robots,
canonical, one JSON-LD block) rather than a deep audit. Accessibility
got a skip-link; a full WCAG pass (contrast ratios, screen-reader
walkthroughs) is a reasonable follow-up, not claimed as done here.
Performance and responsive design were already reasonable from prior
milestones' use of Server Components and Tailwind breakpoints — no
regressions found, nothing new added.

## Milestone 11 — Database Migration Preparation

**Not activated** — see `docs/DATABASE-MIGRATION.md` for the full plan.

| Path | Purpose | Milestone | Status |
|---|---|---|---|
| `backend/db/migrations/0001_initial.up.sql` + `.down.sql` | Full PostgreSQL schema mirroring the JSON data shapes field-for-field | 11 | Active |
| `backend/db/README.md` | Points to the migration plan; states plainly that nothing here is active | 11 | Active |
| `backend/internal/repositories/postgres_client_repository.go` | `PostgresClientRepository` — real SQL via `database/sql`, zero new dependencies (no driver imported) | 11 | Active |
| `backend/internal/repositories/postgres_quote_repository.go` | `PostgresQuoteRepository` — same `Update(id, mutate)` contract as the JSON version, using `SELECT ... FOR UPDATE` + a transaction instead of a mutex | 11 | Active |
| `backend/storage/s3_storage.go` | `S3Storage` stub implementing `Storage`, returns `ErrNotConfigured` from every method | 11 | Active |
| `backend/internal/auth/external_provider_stub.go` | `ExternalProviderStub` implementing `AuthProvider`, proves the seam is ready for a real provider | 11 | Active |
| `backend/internal/config/config.go` | Added unused `DatabaseURL` field (read from `DATABASE_URL`, nothing constructs a connection with it) | 11 | Modified |
| `backend/tests/database_preparation_test.go` | Compile-time interface-satisfaction tests for all four prepared pieces above, plus behavioral tests confirming the stubs correctly refuse to do anything | 11 | Active |
| `docs/DATABASE-MIGRATION.md` | Full migration strategy — schema rationale, why only 2 of 11 repositories, activation steps, dual-write plan, rollback plan, testing strategy | 11 | Active |
| `README.md`, `docs/MILESTONES.md` | Updated status | 11 | Modified |

**Verification that nothing was activated:** `backend/cmd/server/main.go`
references none of `Postgres*`, `S3Storage`, or `ExternalProviderStub`
— confirmed by grep before closing this milestone. `backend/go.sum`
does not exist — confirmed no external Go dependency was added. All
prepared code compiles and its tests pass without a database
connection, cloud credentials, or any network access.
