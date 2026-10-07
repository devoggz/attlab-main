# Development Guide

## Requirements

- Node.js 22+ (see `engines` in package.json)

## Running locally

```bash
npm install
npm run dev            # http://localhost:3000 — UI and API in one process
```

## Environment variables

Copy `.env.example` to `.env.local` and set `AUTH_SECRET`. The frontend
calls the API same-origin; `NEXT_PUBLIC_API_BASE_URL` is optional.

## Checks to run before every milestone report

```bash
npx tsc --noEmit
npx eslint .
npm run test
npm run build
```

## Fonts

`next/font/google` requires network access to `fonts.googleapis.com` at
build time, which isn't available in every environment (e.g. sandboxed
CI). `globals.css` currently ships a system-font stack (`Inter` /
`IBM Plex Mono` as preferred names, falling back to system fonts). To
pin the exact brand webfonts for production, self-host the woff2 files
under `public/fonts/` and load them with `next/font/local`.

## Conventions

- Never call `fetch()` directly in a component — go through `lib/api/*`.
- Never duplicate a component (`CardV2`, `CardFinal`) — extend the
  existing one or explain why responsibility genuinely differs.
- API: route handlers (`app/api/**`) do transport only; `lib/server/services/*`
  do orchestration; `lib/server/store.ts` is the only persistence boundary.

## Frontend tests

`npm run test` runs Vitest (jsdom + React Testing Library) against
`tests/**/*.test.{ts,tsx}`. Config lives in `vitest.config.mts` — the
`.mts` extension is deliberate; a plain `.ts` config fails to resolve
`@vitejs/plugin-react` (ESM-only) when the project itself isn't
`"type": "module"`. `vitest.config.mts` is excluded from the main
`tsconfig.json` because vitest's bundled Vite types conflict with the
project's own `vite`/`@vitejs/plugin-react` versions — a config-file-
only type mismatch, not a real bug; the actual test files are still
type-checked normally.

Coverage philosophy matches the backend (§55): pure logic (validation
schemas, utilities) and behavior that could break user-facing flows —
not chasing 100%.
