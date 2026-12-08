# SOS-Pièces Égarées

Web app to declare lost and found identity documents, match them, and manage returns
through an admin dashboard. Product requirements: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Stack

Next.js 16 (App Router, `cacheComponents` on), React 19, TypeScript, Tailwind CSS 4.
Middleware is called `proxy.ts` in Next 16. Bundled docs: `node_modules/next/dist/docs/`.

## Layout

- `app/(public)/`: landing `/`, main feature `/services`, `/about`, `/contact` (header and footer layout)
- `app/(auth)/login`: admin login
- `app/admin/`: dashboard (sidebar layout), protected
- `components/<area>/`: UI per area (layout, landing, declarations, admin, contact, auth, ui)
- `lib/constants/`: navigation, document types, site info
- `lib/matching/`: pure matching engine, no I/O
- `lib/data/`: the only layer that touches storage (server-only)
- `lib/actions/`: server actions (`"use server"`); admin actions must call `verifySession()`
- `lib/auth/`: sessions; `proxy.ts` does only an optimistic cookie check
- `types/`: domain types

## Conventions

- UI text is in French; code, identifiers and route segments are in English.
- Server Components by default. Add `"use client"` only for interactive components (forms, tabs).
- Brand colours are Tailwind tokens in `app/globals.css`: `brand`, `brand-accent`, `brand-light`, `success`, `muted`.
- Stubs throw `Not implemented` or render `<Placeholder>`. Delete `components/ui/placeholder.tsx` once nothing uses it.
- Escape apostrophes in JSX text (`&apos;`), or ESLint fails.

## Commands

`npm run dev`, `npm run build`, `npm run lint`
