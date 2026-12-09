# SOS-Pièces Égarées: requirements

Source: the owner's HTML prototype (`SOS_PIECES_demo_enrichie.html`), a local demo
that stores data in `localStorage`. This document restates what it does and what the
production web app must add.

## 1. Purpose

A platform where:

- a person who **lost** an identity document declares the loss;
- a person who **found** a document declares it;
- the system **matches** lost and found declarations automatically;
- staff (admins/agents) **verify** each match by hand and organise the **return** of the document.

Context: Cameroon (examples use Yaoundé). The UI is in French (default) and English.

## 2. Actors

| Actor | Access | Can do |
|---|---|---|
| Visitor / declarant | Public, no account | Declare a loss, declare a found document, track a file by its reference, contact the team |
| Agent | Admin login | Review declarations and matches, record returns, read messages |
| Superadmin | Admin login | Everything an agent can do, plus manage users and settings |

## 3. Domain (see `types/`)

### Declaration (`kind: lost | found`)

| Field | Lost | Found | Notes |
|---|---|---|---|
| documentType | required | required | CNI, Passeport, Permis de conduire, Carte scolaire / étudiant, Acte d'état civil, Autre document |
| holderName | required | required ("if legible") | |
| city | required | required | |
| eventDate | optional | optional | date of loss / of discovery |
| place | optional | optional | place or circumstances |
| birthDate, birthPlace, fatherName, motherName | optional | optional, only if legible | "supplemental info", used for matching |
| reference | generated | generated | `SOS-PERTE-YYYYMMDD-XXXXX` / `SOS-TROUVEE-YYYYMMDD-XXXXX` |
| status | | | open → matched → returned / closed |

### Matching rules (taken from the prototype, `lib/matching/`)

1. A candidate pair requires the **same document type** and the **same normalised holder
   name** (accents removed, trimmed, spaces collapsed, uppercase).
2. Supplemental fields are compared **only when both sides filled them in**.
3. Level of a pair:
   - any conflicting field → **ÉCART À VÉRIFIER** (`discrepancy`)
   - otherwise, at least one field agrees → **CORRESPONDANCE À EXAMINER** (`to_review`)
   - otherwise → **IDENTITÉ NON CONFIRMÉE**, supplemental info missing (`unconfirmed`)
4. A match is **only an indication, never proof of identity**. A human check is mandatory
   before any document is returned.

## 4. Pages

### Public: `app/(public)`

| Route | Content |
|---|---|
| `/` | Landing page: hero with two CTAs (lost / found), quick actions, how it works, stats, supported documents, trust & privacy, FAQ, final CTA |
| `/services` | **Main feature**, three tabs (`?tab=lost\|found\|track`): lost form, found form, track a file by its reference. Shows a receipt with the reference after a submission |
| `/about` | Mission and vision, the problem it solves, team, partners, commitments |
| `/contact` | Contact form and contact details |

### Auth: `app/(auth)`

| `/login` | Admin login only. No public sign-up. |

### Admin dashboard: `app/admin` (protected)

| Route | Content |
|---|---|
| `/admin` | KPIs (lost, found, pending matches, returns) and recent activity |
| `/admin/declarations` | Register of all declarations: filters by kind, status, type and city; search by reference or name |
| `/admin/declarations/[reference]` | Detail of one file, its history, linked matches, status changes |
| `/admin/matches` | Run the matching, review candidates side by side, confirm or reject them |
| `/admin/restitutions` | Returns: where the document is kept, appointment, checking agent, completion |
| `/admin/messages` | Inbox of messages sent from the contact page |
| `/admin/users` | Admin and agent accounts (superadmin only) |
| `/admin/settings` | Service settings |

## 5. Non-functional requirements and compliance

- The data is **sensitive personal data**: identity and parents' names. It needs a legal
  framework, access control, an audit trail of admin actions, a retention policy, and HTTPS.
  Check Cameroon's personal-data protection law before going live.
- Messages the prototype already shows that must stay: this is not an official service,
  the reference is not an official document, no certificate is issued, no identity or CNI
  check is done, no reward is paid, and a human must check every match.
- Accessibility: labelled fields, `aria-live` on success messages (the prototype already
  has these), keyboard navigation.
- The site must work well on mobile, since most users will be on phones.

## 6. Open questions for the project owner

1. **Contacting the declarant**: the prototype collects no phone number or email. How do we
   tell people that a match was found? By SMS, email or phone?
2. **Where are found documents kept?** Does the finder keep them, or drop them at a
   partner office (town hall, police station)? This changes the return workflow.
3. **Partners**: will municipal services or the police be involved, and what access will
   they have?
4. **Storage and hosting**: which database, and where is it hosted? This matters for data residency.
5. ~~**Languages**: French only, or French and English?~~ Decided: French (default) and English, with next-intl.
6. **Fees**: is the service free, or is there a fee or reward?
7. **Public matching**: can a visitor see that a possible match exists, or only admins?
   The current structure lets visitors see only their file's status.
8. **Retention**: how long are declarations and returned files kept?
9. **Name matching**: exact match only (as in the prototype), or tolerant of typos and
   name order?

## 7. Technical decisions still pending

- Database and ORM (`lib/data/*` hides this choice from the rest of the code)
- Validation library (`lib/validation/`)
- Session and auth implementation (`lib/auth/session.ts`)
- UI primitives: custom or a component library (`components/ui/`)
