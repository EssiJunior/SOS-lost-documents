# SOS-Pièces Égarées

Web app to declare lost and found identity documents, match them, and manage returns
through an admin dashboard. Product requirements: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Stack

Next.js 16 (App Router, `cacheComponents` on), React 19, TypeScript, Tailwind CSS 4, next-intl 4.
Middleware is called `proxy.ts` in Next 16. Bundled docs: `node_modules/next/dist/docs/`.

## Layout

- `app/[locale]/`: root layout (fonts, theme, i18n, notifications). Every route lives under it.
  - `(public)/`: landing `/`, main feature `/services`, `/about`, `/contact` (header and footer layout)
  - `(auth)/login`: admin login
  - `admin/`: dashboard (sidebar layout), protected
  - `[...rest]`: sends unknown paths to the localised `not-found.tsx`
- `i18n/`: locales and routing (`routing.ts`), locale-aware `Link`/`useRouter` (`navigation.ts`), request config (`request.ts`)
- `messages/<locale>/`: one JSON file per namespace, registered in `messages/<locale>/index.ts`
- `components/ui/design/`: design-system primitives (Button, Eyebrow, Badge, Section, headers…) and `design.css`
- `components/ui/theme/`: Light / Dark / System theming
- `components/<area>/`: UI per area (layout, landing, declarations, admin, contact, auth, ui)
- `lib/constants/`: navigation, document types, site info
- `lib/matching/`: pure matching engine, no I/O
- `lib/data/`: the only layer that touches storage (server-only)
- `lib/actions/`: server actions (`"use server"`); admin actions must call `verifySession()`
- `lib/auth/`: sessions; `proxy.ts` does only an optimistic cookie check
- `types/`: domain types

## Conventions

- UI text is translated (French default, English); code, identifiers and route segments are in English. Never hard-code UI text: add keys to both `messages/fr/*.json` and `messages/en/*.json` (same keys; French uses the typographic apostrophe ’) and read them with `useTranslations` / `getTranslations`. French URLs have no prefix (`/services`), English ones do (`/en/services`).
- Import `Link`, `redirect`, `useRouter`, `usePathname` from `@/i18n/navigation`, never from `next/link` / `next/navigation`, so links keep the language.
- Component files are PascalCase and named after the component they export (`SiteHeader.tsx` exports `SiteHeader`). Folders, route files (`page.tsx`, `layout.tsx`) and non-component modules (`lib/*`, `types.ts`, `index.ts`) stay lowercase or kebab-case.
- Server Components by default. Add `"use client"` only for interactive components (forms, tabs).
- Design system (editorial, modelled on aifordevs.org): Chonburi for titles (h1–h6 and the `t-display`/`t-h*` utilities), Domine for body text and for the small uppercase labels, dates and numbers (the `t-mono*` utilities and `font-mono` point at Domine; there is no monospace font); square corners, hairlines, a 6/12-column `layout-grid` inside `surface`. Type sizes come from the `t-display`, `t-h1`…`t-h6`, `t-body`, `t-small`, `t-mono*` utilities (plain h1–h6 default to the matching size). Build sections from `components/ui/design` before writing new primitives.
- Colours are theme tokens in `app/globals.css`, never raw hex in components: `paper` (background), `ink` (text), `grey-1`…`grey-6`, `dim`, `field`, the `signal` accent (brand sky) and the hue families `amber`, `mint`, `violet`, `coral` (each `-white`, `-light`, base, `-dark`, `-black`; `hue-*` utilities scope them). Brand colours `primary`, `secondary`, `tint`, `success` remain. Text on `signal` uses `text-on-signal`.
- Contrast comes first: text must keep ≥ 7:1 where possible and never below 4.5:1, in both themes. Never put text in `grey-4`. Run `npm run check:contrast` after changing tokens.
- Theme: `<html data-theme="light|dark">` is set by `ThemeScript` before paint and kept in sync by `ThemeProvider` (choice in localStorage, `system` follows the OS). Tailwind's `dark:` variant follows that attribute; in plain CSS use `[data-theme="dark"]`, not `prefers-color-scheme`.
- User feedback (success, errors, match alerts) goes through `useNotifications().notify()` from `components/ui/notifications`, not `alert()` or inline banners. Shared animation keyframes live at the end of `globals.css`; a component with large self-contained CSS gets a co-located plain stylesheet with prefixed class/keyframe names (e.g. `components/ui/Loader.css`, `sos-loader*`). CSS modules are NOT scoped in this project: the Tailwind rule in `next.config.ts` treats every `.css` file as global.
- Stubs throw `Not implemented` or render `<Placeholder>`. Delete `components/ui/Placeholder.tsx` once nothing uses it.
- Escape apostrophes in JSX text (`&apos;`), or ESLint fails.

## Commands

`npm run dev`, `npm run build`, `npm run lint`, `npm run check:contrast`
