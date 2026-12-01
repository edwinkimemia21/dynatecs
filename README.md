# Dynatec Industrial Solutions — Platform (TypeScript + Node + PostgreSQL)

Production platform for **Dynatec Industrial Solutions Ltd** (Nairobi, Kenya): mechanical & electrical engineering, industrial maintenance, CCTV, safety and PPE supply.

Rebuilt from static HTML → **Next.js 15 (App Router, TypeScript) + Node + PostgreSQL (Prisma)** with CMS/Admin, persisted leads, search, and hardened security.

**Read [`implementation.md`](implementation.md) for the full audit, architecture, and migration plan.**

---

## Stack

| Layer | Tech |
|-------|------|
| **Framework** | Next.js 15 (App Router, RSC, ISR) + TypeScript strict |
| **Styling** | Tailwind CSS 3.4, `next/font` (Inter + Bebas Neue), `next/image` |
| **DB** | PostgreSQL 16 + Prisma 6 (migrations + seed) |
| **Auth** | Auth.js (NextAuth v5) — Credentials + PrismaAdapter, RBAC (ADMIN/EDITOR/VIEWER) |
| **Validation** | Zod (shared client + server) + React Hook Form |
| **Email** | Resend (primary) + Nodemailer/Zoho SMTP fallback |
| **Rate limit** | Upstash Redis (sliding 5/10min) + in-memory fallback |
| **Storage** | Vercel Blob (or S3) for uploaded images |
| **Deploy** | Vercel (framework: Next.js) + Neon/Supabase/Vercel Postgres |

Canonical URL: `https://dynatecltd.com` (non-www). All clean URLs preserved (`/about`, `/service/mechanical-engineering`, `/blog/blog-safety-boots`, etc.).

---

## Project structure

```
├── prisma/
│   ├── schema.prisma          # DB schema (Services, Industries, PPE, Projects, Blog, Quotes, Contacts, Users)
│   ├── seed.ts                # Seeds 6 services, 8 industries, 32 PPE products, 6 projects, 6 posts, admin user
│   └── migrations/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (fonts, Toaster)
│   │   ├── globals.css        # Tailwind + design tokens (--brand, --steel)
│   │   ├── (site)/            # Public marketing routes (ISR)
│   │   │   ├── page.tsx       # Home
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── service/[slug]/page.tsx
│   │   │   ├── industries/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── ppe-products/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── blog/[slug]/page.tsx
│   │   │   ├── quote/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── (admin)/admin/     # Admin (SSR, auth-gated)
│   │   │   ├── page.tsx       # Dashboard
│   │   │   ├── quotes/ contacts/ services/ projects/ ppe/ blog/ industries/ users/ settings/
│   │   │   └── login/page.tsx
│   │   ├── api/
│   │   │   ├── quotes/route.ts    # POST quote (persist + email)
│   │   │   ├── contacts/route.ts  # POST contact
│   │   │   ├── send-email/route.ts# Legacy shim (old /api/send-email)
│   │   │   ├── search/route.ts
│   │   │   ├── health/route.ts
│   │   │   └── auth/[...nextauth]/
│   │   ├── sitemap.ts         # Auto from DB
│   │   ├── robots.ts
│   │   ├── manifest.ts
│   │   ├── rss.xml/route.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/ (Button, Input, Textarea, Card)
│   │   ├── site/ (Header, Footer)
│   │   └── forms/ (QuoteForm, ContactForm)
│   └── lib/
│       ├── prisma.ts
│       ├── auth.ts
│       ├── validators/ (quote, contact, blog)
│       ├── email/ (send, templates)
│       ├── ratelimit.ts
│       ├── seo.ts
│       ├── data.ts (DB + fallback)
│       └── utils.ts
├── public/assets/             # Images, fonts (served at /assets/*)
│   └── images/
├── .env.example
├── next.config.ts
├── tailwind.config.js
└── vercel.json
```

Legacy static HTML (`index.html`, `about.html`, etc.) remains at repo root for reference but is **not served** by Next.js (only `public/` is served). Safe to archive to `legacy/` after cutover.

---

## Local development

Requirements: Node.js 20+, PostgreSQL 16 (local or Neon/Supabase).

```bash
npm install

# 1. Env
cp .env.example .env
# Edit .env → set DATABASE_URL (local postgres or Neon), AUTH_SECRET, SMTP/RESEND, etc.

# 2. DB
npx prisma migrate dev --name init   # creates tables
npm run db:seed                       # seeds services, industries, PPE, projects, blog, admin user
# Admin seeded: admin@dynatecltd.com / Dynatec@2026! (change on first login)

# 3. Dev
npm run dev
# open http://localhost:3000

# 4. Build check (no DB required — falls back to static data)
npm run build
npm run start
```

### Without a DB (fallback mode)

If `DATABASE_URL` is unreachable, public pages still render from `src/lib/data.ts` fallbacks and `npm run build` succeeds (you'll see `prisma:error Authentication failed` logs — normal). Forms will **still send email** (if SMTP/Resend configured) and return success, but won't persist to DB until DB is provisioned.

---

## Env vars

See `.env.example` for full list. Required for production (Vercel → Settings → Environment Variables):

```
DATABASE_URL, DIRECT_URL, AUTH_SECRET, AUTH_URL, NEXT_PUBLIC_SITE_URL
MAIL_FROM, MAIL_TO, SMTP_HOST/PORT/USER/PASS  or  RESEND_API_KEY
UPSTASH_REDIS_REST_URL/ TOKEN (optional but recommended)
BLOB_READ_WRITE_TOKEN (for image uploads)
```

`DATABASE_URL` examples:
- Neon: `postgresql://user:pass@ep-xxx.neon.tech/dynatec?sslmode=require`
- Supabase: `postgresql://postgres:pass@db.xxx.supabase.co:5432/postgres`
- Vercel Postgres: auto-injected as `POSTGRES_PRISMA_URL` → copy to `DATABASE_URL`
- Local: `postgresql://postgres:postgres@localhost:5432/dynatec?sslmode=disable`

---

## API

### Public (rate-limited 5/10min per IP, honeypot + 2s timing trap)

- `POST /api/quotes` — `{name, company?, email, phone?, serviceSlug?, message, honeypot?, formTimeMs?}` → `201 {success, message}` or `400 {errors}` or `429`
- `POST /api/contacts` — `{name, email, phone?, message, ...}` → same
- `POST /api/send-email` — legacy shim, maps old `{type:"quote"|"contact", service, ...}` to above
- `GET /api/search?q=` — global search (services, projects, posts, PPE)
- `GET /api/health` — `{ok, db, version}`

Frontend `QuoteForm` / `ContactForm` (`src/components/forms/`) handle honeypot injection, `formTimeMs`, loading states, inline field errors, and `sonner` toasts.

### Admin (auth + RBAC, `/api/admin/*`)

CRUD for services, industries, PPE categories/products, projects, blog posts/tags, quotes/contacts triage, users, settings, plus `POST /api/admin/revalidate` for on-demand ISR.

---

## Admin

Visit `/admin` → redirects to `/admin/login` if unauthed.

- **Seeded admin:** `admin@dynatecltd.com` / `Dynatec@2026!`
- Change password immediately via Prisma Studio (`npm run db:studio`) or future profile page.
- RBAC: `ADMIN` (all), `EDITOR` (CRUD content, triage leads), `VIEWER` (read-only).

Admin pages are `force-dynamic` (no cache) and audit every mutation to `AuditLog`.

---

## SEO

- All 23 clean URLs preserved; `generateStaticParams` for 6 services + 6 blog posts.
- Legacy flat blog URLs `/blog-safety-boots` → rewritten to `/blog/blog-safety-boots` (both work, canonical is `/blog/blog-safety-boots`).
- `src/app/sitemap.ts` + `robots.ts` + `manifest.ts` auto-generated from DB (fallback to static list if DB down).
- `rss.xml` at `/rss.xml`.
- Per-page `generateMetadata` + JSON-LD (`Organization`, `Service`, `BlogPosting`, `BreadcrumbList`).

---

## Deploying (Vercel)

1. Push to GitHub and import in Vercel (Framework: **Next.js**).
2. Add env vars (see above) to **Production** and **Preview**.
3. Add domains `dynatecltd.com` + `www.dynatecltd.com` in Vercel → Settings → Domains → set `dynatecltd.com` as primary (www 308s to apex; don't add www→apex redirect in `next.config` — dashboard handles it).
4. **DB:** create Neon/Supabase/Vercel Postgres, copy URL to `DATABASE_URL`, then in Vercel → Deployments → redeploy, then run migrations:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```
   Or set `buildCommand` to `prisma migrate deploy && prisma generate && next build` and redeploy.
5. Test: `POST /api/health` → `db: up`, submit a quote at `/quote`, check `/admin/quotes` and inbox.
6. Submit `https://dynatecltd.com/sitemap.xml` in Google Search Console.

---

## Security checklist (do now)

- **Rotate Zoho `info@dynatecltd.com` password** — old `Nairobi@2026` was committed to git history (`.env` + `legacy_api/send-email.legacy.js`). Update `SMTP_PASS` in Vercel + local `.env`.
- Purge history before making repo public: `git filter-repo` or BFG on `.env` and `legacy_api/`.
- Set `AUTH_SECRET` (`openssl rand -base64 32`), keep `APP_ENV=production`.
- Enable Upstash Redis for durable rate limiting; otherwise fallback is in-memory per instance.

---

## Legacy reference

- Original static site preserved at repo root (`index.html`, `about.html`, `service/*.html`, etc.) + `legacy_api/send-email.legacy.js`.
- Old `assets/js/main.js` → now `src/components/site/Header.tsx` + `forms/*` (typed, no fetch injection).
- Old `api/send-email.js` (nodemailer, in-memory rate limit) → `src/app/api/quotes|contacts/route.ts` (Zod, durable limit, DB persist + Resend).
- Old `sitemap.xml`/`robots.txt` (static) → `src/app/sitemap.ts`/`robots.ts` (dynamic).

Remove legacy files after 30 days stable (or move to `legacy/`).
