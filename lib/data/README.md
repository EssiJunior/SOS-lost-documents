# Data access layer

All reads/writes to storage go through this folder. Pages, components and server
actions never talk to the database directly.

- `declarations.ts` — CRUD + search on declarations
- `matches.ts` — candidate matches and their review decisions
- `restitutions.ts` — hand-over records
- `messages.ts` — contact form submissions
- `users.ts` — admin accounts

Storage technology is still to be decided (see docs/REQUIREMENTS.md → Open questions).
Server-only: never import these modules from a Client Component.
