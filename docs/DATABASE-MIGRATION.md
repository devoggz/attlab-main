> **Note:** the Go backend described below was removed and replaced by Next.js route handlers (`app/api/**`) + `lib/server/**`. HTTP routes and response shapes are unchanged; Go-specific file paths in this document are historical.

# Database Migration Plan (Milestone 11 — preparation only)

**Status: not activated.** Nothing in this document has been run.
`backend/data/**/*.json` remains the live persistence layer. This
document exists so activation, whenever it happens, is a reviewed
decision with a plan behind it — not a scramble.

## Why this was easy to prepare

Every domain service (`internal/quotes`, `internal/orders`,
`internal/clients`, etc.) depends on a repository **interface**
(`ClientRepository`, `QuoteRepository`, ...), never on
`JsonClientRepository` or any JSON-specific type directly. That
boundary — required since Milestone 01's scaffold — is what makes this
a "prepare now, activate later" milestone instead of a rewrite.

## What's prepared

1. **Schema** — `backend/db/migrations/0001_initial.up.sql` (+ `.down.sql`).
   Mirrors the JSON data shapes field-for-field, in
   [golang-migrate](https://github.com/golang-migrate/migrate) naming
   so a real migration tool picks it up unchanged.
2. **Two representative repositories** —
   `internal/repositories/postgres_client_repository.go` and
   `postgres_quote_repository.go`. Real SQL, `database/sql` only (no
   driver import anywhere, so this compiles without a Postgres driver
   in `go.mod` — confirmed by the absence of `backend/go.sum`).
   `PostgresQuoteRepository.Update` reproduces `JsonQuoteRepository`'s
   atomicity contract (the same `mutate(*Quote, []Quote)` signature)
   using `SELECT ... FOR UPDATE` inside a transaction instead of an
   in-process mutex — callers (`QuoteService.Price`, etc.) don't change.
3. **Storage abstraction** — `storage/s3_storage.go`. Implements
   `Storage`, returns `ErrNotConfigured` from every method. Proves the
   interface is ready for S3/R2 (§27) without an AWS SDK dependency.
4. **Auth migration seam** — `auth/external_provider_stub.go`.
   Implements `AuthProvider`, returns
   `ErrExternalProviderNotConfigured`. Proves `RequireClient`/
   `RequireStaff`/every handler already depend on the interface, not
   `MockAuthProvider` — a real provider (Auth.js, Clerk, Supabase,
   custom sessions) is a constructor swap in `main.go`, nothing else.
5. **Config** — `DatabaseURL` field in `internal/config`, read from
   `DATABASE_URL`, unused by anything. Documents the eventual
   connection string shape without opening a connection.

## Why only 2 of 11 repositories

Writing all eleven (`Service`, `Project`, `QuoteRequest`, `Quote`,
`Client`, `Staff`, `Product`, `PricingRule`, `DeliveryZone`, `Order`,
`Activity`) would be mechanical repetition of the same two patterns
already demonstrated: simple CRUD (`Client`) and atomic
read-mutate-write (`Quote`). Writing all eleven now, untested against
a real database, risks subtly-wrong SQL sitting unreviewed for longer
than necessary. The remaining nine follow directly from these two
templates when activation is actually scheduled.

## Activation steps (when this is scheduled — not now)

1. Provision a Postgres instance; set `DATABASE_URL`.
2. Run `0001_initial.up.sql` via a real migration tool (golang-migrate
   or equivalent) against an **empty** database — never against
   existing JSON data directly.
3. Add a Postgres driver to `go.mod` (e.g. `github.com/jackc/pgx` or
   `github.com/lib/pq`) and a small `db.Connect(cfg.DatabaseURL)`
   helper in `cmd/server/main.go` that returns `*sql.DB`.
4. Write the remaining 9 repositories following the two patterns above.
5. **Dual-write period**: for one deploy cycle, write to both JSON and
   Postgres repositories (a thin decorator implementing the same
   interface, fanning out to both), reading from JSON only. Compare
   outputs in logs/tests to catch discrepancies before cutover.
6. **Data export**: a one-time script reading every `backend/data/**/*.json`
   file and inserting into Postgres — run once, against production
   data, with a full backup taken immediately before. (Not written yet
   — §11 says prepare, not migrate production data.)
7. **Cutover**: swap each `NewJson*Repository(...)` call in `main.go`
   for `NewPostgres*Repository(db)`. Since every call site already
   depends on the interface type, this is a one-line change per
   repository — no handler, service, or test code changes.
8. **Rollback plan**: keep the JSON files as a cold backup for at
   least one release cycle after cutover; reverting step 7 restores
   the previous behavior immediately since nothing else changed.
9. **Testing strategy**: the existing Go test suite already constructs
   repositories directly (e.g. `repositories.NewJsonQuoteRepository(dir)`
   in `tests/*_test.go`). Once a real Postgres instance is available
   in CI, the same test functions can run twice — once per
   constructor — to verify both implementations satisfy identical
   behavior. This is why `Update`'s signature was matched exactly
   rather than "close enough."

## What this milestone deliberately did not do

- No Postgres driver added to `go.mod`.
- No connection opened, anywhere, ever, during this milestone.
- No production data read, exported, or migrated.
- No `main.go` wiring changed — every repository/provider/storage
  construction still points at the JSON/mock/local implementations.
