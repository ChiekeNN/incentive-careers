# Incentive Careers — Life Sciences Recruitment

A production-ready marketing and hiring website for **Incentive Careers**, a life sciences recruitment firm and member of Sanford Rose Associates®.

Built with the Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, Drizzle ORM + PostgreSQL, Zod, Resend and Cloudflare Turnstile.

> **Note on ORM:** the brief referenced Prisma. This environment provisions PostgreSQL through Drizzle ORM, so the schema, queries and migrations live in `src/db/` using `drizzle-orm/pg-core`. Everything else in the brief is implemented as specified.

---

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero with animated stats, sector marquee, who-we-are, six specialisms, features, process, testimonials, CTA |
| `/clients` | Hero with four highlight cards, marquee, three practices, 4 selection questions, 40K+ contacts band, retention cards, 4-step search, testimonials, CTA |
| `/candidates` | Candidate benefits, live job search (keyword/sector/location), resume form with drag-and-drop CV upload, confidential contact sidebar |
| `/our-process` | Four alternating methodology stages, FAQ accordion, CTA band |
| `/services` | Retained, contingent and project team hiring models, engagement steps, CTA (all copy flagged as placeholder) |
| `/apply-here` | Keyboard-accessible tabs — employer vacancy form and candidate resume form (same API routes as `/candidates`) |
| `/contact` | Contact details, message form with success state, process teaser, embedded office map, quick answers |
| `/jobs` | All published roles with filters |
| `/jobs/[slug]` | Dynamic job detail, apply form, JobPosting JSON-LD, related roles |
| `/admin` | Staff login (signed httpOnly session cookie) |
| `/admin/dashboard` | Counts and the latest enquiries/resumes |
| `/admin/jobs` | Create, edit, publish/unpublish and delete jobs |
| `/admin/inbox` | Contact messages, candidate resumes (download), employer vacancies and newsletter subscribers |

Plus `sitemap.xml`, `robots.txt`, Organization + WebSite JSON-LD, per-page Open Graph/Twitter metadata and `icon.svg` favicon.

---

## Stack

- **Next.js 16 (App Router)** + React 19 + TypeScript
- **Tailwind CSS v4** with design tokens declared in `src/app/globals.css` (`@theme`)
- **Framer Motion** for scroll reveals and count-up statistics (all respect `prefers-reduced-motion`)
- **PostgreSQL + Drizzle ORM** (`src/db/schema.ts`, `src/db/index.ts`)
- **Zod** validation on the server for every form
- **Resend** transactional email (team notification + candidate/employer auto-reply)
- **Cloudflare Turnstile** spam protection (enabled automatically when keys are configured)

### Design system

Tokens are defined in `src/app/globals.css`:

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#08212f` | Primary deep navy, headings, footer, CTA bands |
| `teal` | `#10565c` | Secondary brand colour, links, icons |
| `accent` | `#b9764a` | Single accent — ratings, highlights, focus accents |
| `cream` / `sand` / `line` | warm neutrals | Page background, cards, borders |
| `font-serif` | Fraunces / Georgia | Headings |
| `font-sans` | Inter / system | Body copy |

Type scale is fluid (`clamp()`), sections use generous padding, and every interactive element has a visible focus ring.

---

## Content architecture

All copy is typed and centralised:

- `src/content/siteConfig.ts` — contact details, navigation, sectors, locations, employment types
- `src/content/home.ts` — Home page content
- `src/content/candidates.ts` — Candidates content
- `src/content/pages.ts` — Clients, Our Process, Services, Contact and Apply Here content
- `src/content/types.ts` — shared content types

Contact details (San Francisco) are defined **once** in `siteConfig.ts` and used by the header, footer, CTAs, forms, JSON-LD and sitemap.

### Placeholder copy to review

The following are intentionally marked as placeholders in the UI/content and awaiting sign-off:

1. `/our-process` FAQ answers (flagged inline as “Placeholder answer — awaiting sign-off”)
2. Home and Clients testimonials (paraphrased, marked as placeholder)
3. `/services` service descriptions and engagement features (flagged with a placeholder banner)
4. `/apply-here` introductory copy (flagged in the hero)
5. Candidate experience quote on `/candidates`

---

## Environment variables

Copy `.env.example` to `.env` and fill in the values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes (runtime) | PostgreSQL connection string; builds can run without it, but database-backed features require it |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL used for metadata, sitemap and JSON-LD |
| `AUTH_SECRET` | yes (prod) | HMAC secret for the signed admin session cookie |
| `ADMIN_EMAIL` | yes | Bootstrap staff account email |
| `ADMIN_PASSWORD` | yes | Bootstrap staff account password (used by the seed script) |
| `RESEND_API_KEY` | no | Resend API key. When unset, emails are logged and skipped — submissions still save |
| `EMAIL_FROM` | no | Verified Resend sender, e.g. `Incentive Careers <noreply@yourdomain.com>` |
| `TEAM_NOTIFICATION_EMAIL` | no | Where team notifications go (defaults to `info@incentivecareers.com`) |
| `EMAIL_REPLY_TO` | no | Reply-to address for outbound mail |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | no | Cloudflare Turnstile site key (widget renders only when set) |
| `TURNSTILE_SECRET_KEY` | no | Cloudflare Turnstile secret (server verification; skipped when unset) |

**Local defaults in this repo:** admin login is `admin@incentivecareers.com` / `Incentive2026!` (change before deploying).

---

## Local development

```bash
npm install
cp .env.example .env        # then set DATABASE_URL and secrets
npx drizzle-kit push        # create tables
node scripts/seed.mjs       # seed staff account + 6 sample jobs (idempotent)
npm run dev
```

Open http://localhost:3000 — the health check is at `/api/health`.

### Useful commands

```bash
npm run dev         # development server
npm run build       # production build
npm run lint        # ESLint
npm run typecheck   # TypeScript, no emit
npx drizzle-kit push
node scripts/seed.mjs
```

---

## API routes

| Route | Method | Notes |
| --- | --- | --- |
| `/api/health` | GET | Database health check used by the platform |
| `/api/contact` | POST | Zod validation → Turnstile → `contact_messages` → team email + auto-reply |
| `/api/resume` | POST | Multipart upload, PDF/DOC/DOCX ≤ 5MB, stored in `resumes` (base64) → emails |
| `/api/vacancy` | POST | Employer vacancy → `vacancies` → team email + auto-reply |
| `/api/newsletter` | POST | Upsert subscriber (duplicates ignored) |
| `/api/admin/resumes/[id]` | GET | Authenticated CV download (401 without a staff session) |

Every form returns `{ ok, message, errors }` so the client can render field-level errors, and all writes are validated server-side even though the browser validates first.

---

## Database

Tables (`src/db/schema.ts`): `jobs`, `contact_messages`, `resumes`, `vacancies`, `subscribers`, `staff`.

Seed data (`scripts/seed.mjs`) creates the admin account and six sample roles, including **Sr. Director of Clinical Call Center Operations** in San Francisco.

---

## Deployment (Vercel)

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Provision PostgreSQL (Vercel Postgres, Neon, Supabase, RDS, …) and copy the connection string.
3. Add the environment variables from the table above. Set `NEXT_PUBLIC_SITE_URL` to your production domain and generate a long random `AUTH_SECRET`.
4. Run `npx drizzle-kit push` against the production database (locally with the production `DATABASE_URL`, or from a CI step), then `node scripts/seed.mjs`.
5. Add your domain and verify the Resend sending domain; set `EMAIL_FROM` to a verified address.
6. Create a Cloudflare Turnstile widget for the domain and add both keys.
7. Deploy. Confirm `/api/health` returns `{ "ok": true }`, `/sitemap.xml` lists your jobs, and `/admin` signs in with the seeded or env credentials.

### Notes

- Admin pages and `/api/admin/*` are `noindex` and disallowed in `robots.txt`.
- The Turnstile widget is only rendered when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` exists, so local development works without Cloudflare credentials; server verification is skipped in the same situation.
- Uploaded CVs are stored as base64 in PostgreSQL for portability. For high-volume production use, swap the storage layer in `/api/resume` for object storage (S3/R2/Vercel Blob) and keep only metadata in the database.

---

## Accessibility & performance

- WCAG AA-oriented colour contrast, visible focus states, skip-to-content link, semantic landmarks, `aria-current`, `aria-expanded`, labelled form fields and live regions for form status.
- Tabs on `/apply-here` follow the WAI-ARIA tabs pattern with arrow/Home/End keyboard support.
- FAQ accordion uses native buttons with `aria-expanded`/`aria-controls`.
- `prefers-reduced-motion` disables reveals, count-ups and the marquee.
- Remote photography is served through `next/image` with explicit `sizes`; fonts are loaded with `display=swap` and preconnection hints.
#   i n c e n t i v e - c a r e e r s 
 
 