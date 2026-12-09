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
- Component files are PascalCase and named after the component they export (`SiteHeader.tsx` exports `SiteHeader`). Folders, route files (`page.tsx`, `layout.tsx`) and non-component modules (`lib/*`, `types.ts`, `index.ts`) stay lowercase or kebab-case.
- Server Components by default. Add `"use client"` only for interactive components (forms, tabs).
- Colors come from the owner's prototype and are Tailwind tokens in `app/globals.css`: `primary` (#123d70 navy), `secondary` (#1e6091 blue), `tint` (#eef5fb), `success` (#176b45), `muted`, `border`. Pair heading/link text as `text-primary dark:text-tint`. Headings (h1–h6) use Arvo; body text uses Lato. Headings get their size and weight from the base type scale, so don't add size or weight classes to them.
- User feedback (success, errors, match alerts) goes through `useNotifications().notify()` from `components/ui/notifications`, not `alert()` or inline banners. Shared animation keyframes live at the end of `globals.css`; a component with large self-contained CSS gets a co-located plain stylesheet with prefixed class/keyframe names (e.g. `components/ui/Loader.css`, `sos-loader*`). CSS modules are NOT scoped in this project: the Tailwind rule in `next.config.ts` treats every `.css` file as global.
- Stubs throw `Not implemented` or render `<Placeholder>`. Delete `components/ui/Placeholder.tsx` once nothing uses it.
- Escape apostrophes in JSX text (`&apos;`), or ESLint fails.

## Commands

`npm run dev`, `npm run build`, `npm run lint`
