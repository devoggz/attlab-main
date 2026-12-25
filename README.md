# ATTLAB

**Visual communications. Made tangible.**

Print, photography and film for organisations that have something worth
saying. ATTLAB is a visual production studio for Kenyan and East African
corporates, NGOs, foundations and institutions, evolving from a marketing
website into a full brief → quote → production → delivery platform.

## Stack

- **Frontend:** Next.js (App Router) · TypeScript · Tailwind CSS
- **API:** Next.js route handlers (`app/api/**`) over a TypeScript domain
  layer (`lib/server/**`) — pricing, state machines, mock auth, portal/admin
  services. Pure Node; no separate backend process.
- **Persistence (current):** in-memory store seeded from `lib/server/seed.ts`.
  Resets on restart / cold start — suitable for previews only. Swap
  `lib/server/store.ts` for a real database when going live.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3000  (UI + API together)
```

## Environment variables

| Name | Needed | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Production | Postgres connection string for quote requests, quotes and orders. The table is created automatically. |
| `AUTH_SECRET` | Production | Random string of 32+ characters that signs sessions (`openssl rand -hex 32`). |
| `ADMIN_EMAIL` | For `/admin` | Email for the admin account. |
| `ADMIN_PASSWORD` | For `/admin` | At least 12 characters. |
| `CV_PASSWORD` | For `/cv` | Password for the CV page. |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Only if the API is served from another origin. |

The client portal is switched off until sign-in can verify email ownership.

## Status

**Milestones 01–11** are complete — foundation through database
migration preparation. See `docs/MILESTONES.md` for details.
The Go backend has been removed; the API is now implemented in Next.js
route handlers with in-memory persistence (preview mode). The PostgreSQL
plan in `docs/DATABASE-MIGRATION.md` still describes the target schema but
its Go-specific steps are superseded.
