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
npm install            # or: pnpm install
cp .env.example .env.local   # set AUTH_SECRET
npm run dev            # http://localhost:3000  (UI + API together)
```

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — system architecture and boundaries
- [`docs/API.md`](docs/API.md) — API reference (routes unchanged; now served by Next.js)
- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) — local dev workflow
- [`docs/DATABASE-MIGRATION.md`](docs/DATABASE-MIGRATION.md) — PostgreSQL migration plan (prepared, not activated)
- [`docs/MILESTONES.md`](docs/MILESTONES.md) — build roadmap
- [`docs/FILE-MANIFEST.md`](docs/FILE-MANIFEST.md) — permanent map of the codebase

## Status

**Milestones 01–11** are complete — foundation through database
migration preparation. See `docs/MILESTONES.md` for details.
The Go backend has been removed; the API is now implemented in Next.js
route handlers with in-memory persistence (preview mode). The PostgreSQL
plan in `docs/DATABASE-MIGRATION.md` still describes the target schema but
its Go-specific steps are superseded.
