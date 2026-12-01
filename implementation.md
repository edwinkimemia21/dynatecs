# Dynatec Industrial Solutions — TypeScript + Node + PostgreSQL Overhaul — Implementation Plan

> **Purpose:** Full conversion of the legacy static HTML + Vercel serverless `api/send-email.js` site into a modern, maintainable, database-backed **TypeScript + Node.js + PostgreSQL** application. This document is the single source of truth for architecture, data model, migration and delivery phases. It supersedes all prior revisions (which assumed a static/PHP/Vercel-only approach).

**Date:** 2026-09-03 · **Status:** Planning / Pending Approval · **Version:** 5.0 (TS overhaul)
**Canonical URL:** `https://dynatecltd.com` (non-www) · **Contact:** info@dynatecltd.com · +254 143 293 534 · Spur Mall, Ruiru

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Current State Audit](#2-current-state-audit)
3. [Goals & Non-Goals](#3-goals--non-goals)
4. [Target Architecture](#4-target-architecture)
5. [Tech Stack Decisions & Rationale](#5-tech-stack-decisions--rationale)
6. [Data Model — PostgreSQL + Prisma](#6-data-model--postgresql--prisma)
7. [API Design](#7-api-design)
8. [Frontend Architecture](#8-frontend-architecture)
9. [Security Hardening](#9-security-hardening)
10. [SEO Preservation & Improvements](#10-seo-preservation--improvements)
11. [Performance Overhaul](#11-performance-overhaul)
12. [Overhaul & Improvement Backlog](#12-overhaul--improvement-backlog)
13. [Project Structure (Proposed)](#13-project-structure-proposed)
14. [Migration Strategy (Zero-Downtime)](#14-migration-strategy-zero-downtime)
15. [Implementation Roadmap (Phases)](#15-implementation-roadmap-phases)
16. [DevOps, Environments & Deployment](#16-devops-environments--deployment)
17. [Testing Strategy](#17-testing-strategy)
18. [Observability, Analytics & Compliance](#18-observability-analytics--compliance)
19. [Risks & Mitigations](#19-risks--mitigations)
20. [Post-Launch Owner Actions](#20-post-launch-owner-actions)
21. [Appendix](#21-appendix)

---

## 1. Executive Summary

Dynatec today is a **17-page static HTML marketing site** (`index.html`, `about.html`, `services.html`, 6 `service/*.html`, `industries.html`, `projects.html`, `ppe-products.html`, `blog.html` + 6 posts, `quote.html`, `contact.html`, `404.html`) with:

- A single serverless endpoint `api/send-email.js` (Node + `nodemailer` via Zoho SMTP) for two forms.
- No database, no CMS, no admin, no auth, no persistence beyond email.
- Client logic in `assets/js/main.js` (vanilla JS, header/footer injection, form handling).
- Pre-compiled Tailwind CSS `assets/css/style.css` (v4.3, ~1700 lines) + `fonts.css` / `blog.css`, ~90 images.

**Outcome after overhaul:** A single **TypeScript monorepo deployed on Vercel** (or any Node host) backed by **PostgreSQL**, with a proper **CMS/Admin** for non-devs to manage services, projects, PPE catalog, industries, blog posts, quotes and contacts; **persisted submissions** (not just email), **auth**, **search**, **analytics**, and **modern DX** (type safety, linting, tests, CI).

The migration **preserves all existing clean URLs** (`/about`, `/service/mechanical-engineering`, etc.), canonicals, sitemap and SEO equity — no 404s for indexed pages.

---

## 2. Current State Audit

### 2.1 Inventory (verified on disk 2026-09-03)

| Area | Files | Notes |
|------|-------|-------|
| **Pages** | `index.html`, `about.html`, `services.html`, `service/{6}.html`, `industries.html`, `projects.html`, `ppe-products.html`, `blog.html`, `blog-*.html` (×6), `quote.html`, `contact.html`, `404.html` | 23 HTML files total (17 unique routes; `service/` counts as 6). |
| **API** | `api/send-email.js` (237 LOC) | POST only, validates, honeypot + timing trap, in-memory rate limit, nodemailer. Requires env: `SMTP_HOST/PORT/USER/PASS/MAIL_FROM/MAIL_TO/APP_ENV/ALLOWED_HOST`. |
| **Frontend JS** | `assets/js/main.js` (211 LOC) | Header/footer fetch injection (`assets/components/header.html/.footer.html`), menu toggle, active nav, toast region, anti-bot injection + FormData → `POST /api/send-email` for `#quote` + `#contact-form`. |
| **Styles** | `assets/css/style.css` (compiled Tailwind), `fonts.css`, `blog.css` | No `tailwind.config` / build pipeline checked in; manual re-compile required. |
| **Images** | `assets/images/*` (~90) | JPG/PNG mix, no WebP/AVIF, no image optimization pipeline. |
| **SEO** | `sitemap.xml` (23 URLs), `robots.txt`, `site.webmanifest`, canonical + OG + JSON-LD on every page | Generally good; minor: sitemap uses clean URLs, Vercel `cleanUrls: true` matches `.htaccess` rewrite (7 lines) for Apache parity. |
| **Config** | `vercel.json`, `.htaccess`, `.env.example`/`.env`, `package.json` | `vercel.json` sets `cleanUrls`, security headers, CSP. `.env` **contains real Zoho password** (`Nairobi@2026`) — **burned, must rotate**. |

### 2.2 Issues Found (severity-ordered)

#### CRITICAL — Security & Correctness

1. **Credential exposure** — `api/send-email.js` once read hardcoded values; now env-driven, but `.env` with live credentials was examined on disk and git history still contains `Nairobi@2026`. **Must rotate + purge history (BFG/`filter-repo`).**
2. **In-memory rate limiting** — `Map` per serverless instance = not durable; burst across instances bypasses it. No CAPTCHA/turnstile.
3. **No persistence** — if SMTP fails, lead is lost forever; no retry queue, no audit trail.
4. **No input length limits on backend beyond validation** — body cap 100k, but no `company` length check; DoS risk.
5. **Footer component bug** — `footer.html:53,58,63,68` has malformed attribute `"` before `class=` (duplicate quote) → broken HTML parsing.

#### HIGH — Maintainability

6. **Zero build/type safety** — vanilla JS, no TS, no linter, no tests, no CI.
7. **Duplicated header markup** — header is both fetched as component *and* inlined per page (23 copies) → drift risk.
8. **Hardcoded content** — PPE catalog (32 products in 8 categories), blog posts, service detail blocks are static HTML; any copy change requires dev + redeploy.
9. **No auth / RBAC** — anyone with repo access can deploy; no admin concept.
10. **Tailwind compiled artifact checked in** — without source config, future styling changes are painful.

#### MEDIUM — SEO/Perf/A11y

11. **90 `<img>` without `width`/`height` + few with `loading=lazy`** — CLS risk, no `next/image` optimization.
12. **No RSS feed** for blog; no search; no pagination.
13. **No analytics** (GA4/Plausible) wired.
14. **Duplicate quote forms** — `#quote` appears on `index.html`, `quote.html`, `industries.html`, `projects.html` with slightly different names/validation — UX inconsistency.
15. **Missing `alt` hygiene** on some images; toast duplicated logic previously consolidated but still vanilla.

---

## 3. Goals & Non-Goals

### Goals

- **G1 — Type safety end-to-end (TS).** No `any` in application code; shared Zod schemas between client/server.
- **G2 — Persistent backend.** PostgreSQL as source of truth; all form submissions stored + emailable + admin-manageable.
- **G3 — CMS/Admin.** Non-dev owners can CRUD services, projects, PPE products/categories, industries, blog posts, and triage quotes/contacts without touching HTML.
- **G4 — Preserve SEO equity.** Identical public URLs, redirects, canonicals, sitemap auto-generated from DB, structured data.
- **G5 — Harden security.** Rotate secrets, durable rate limiting, CSRF, CSP, auth, audit log.
- **G6 — Improve performance.** Lighthouse 95+ on perf/a11y/SEO, image optimization, edge caching, proper Tailwind pipeline.
- **G7 — Modern DX.** Lint, format, test, CI, preview deploys, DB migrations, seeded data.

### Non-Goals (this phase)

- E-commerce checkout / cart (PPE is catalog-only; quote-based).
- Native mobile app.
- Multi-language i18n (kept en-only; architecture ready for it).
- Live chat / chatbot (WhatsApp floating button retained).

---

## 4. Target Architecture

### 4.1 High-Level Diagram

```
                   +-------------------+        +-------------------+
                   |  Vercel Edge      |        |  PostgreSQL      |
  Browser + SEO -> |  Next.js 15       +------->+  (Neon/Supabase/ |
  crawlers         |  App Router (TS)  |  Prisma|  Vercel Postgres)|
                   |  SSR / ISR / RSC  |<------+  +-------+-------+
                   +---------+---------+        |       |
                             |                Prisma  Drizzle
                   +---------v---------+        |   (pick one)
                   |  Node API Layer   |        |
                   |  /api/* (Route    |<-------+
                   |   Handlers)       |
                   |  Auth.js, Zod,    |
                   |  Nodemailer/Resend|
                   +---------+---------+
                             |
                   +---------v---------+
                   |  External SVCS    |
                   |  Zoho SMTP /      |
                   |  Resend /         |
                   |  Upstash Redis    |
                   |  (rate limit)     |
                   |  Vercel Blob/S3   |
                   |  (images)         |
                   +-------------------+
```

### 4.2 Deployment Topologies (choose one)

| Option | When to choose | Trade-offs |
|--------|---------------|------------|
| **A — Next.js full-stack on Vercel (RECOMMENDED)** | Team wants one repo, one deploy, best SEO, Vercel Postgres/Neon | Simplest; Vercel handles ISR/edge. Matches current `vercel.json` nicely. |
| **B — Decoupled: Next.js FE + Express/Fastify BE** | Need separate scaling or to host API elsewhere | More ops overhead; keep only if you already run a Node fleet. |

This plan implements **Option A** (Next.js full-stack). If you later need a standalone API, the `src/server/*` layer extracts cleanly into an Express app.

### 4.3 Rendering Strategy

- **Marketing pages** (`/`, `/about`, `/services`, `/industries`, `/projects`, `/ppe-products`, `/contact`, `/quote`): **ISR** (`revalidate = 3600`) from DB, with on-demand revalidation via Admin.
- **Service detail** (`/service/[slug]`), **Blog post** (`/blog/[slug]`), **PPE category** deep links: **ISR + `generateStaticParams`**.
- **Blog index** (`/blog`): ISR + server-side search/filter.
- **Admin** (`/admin/*`): **SSR, auth-gated, no cache**.
- **API** (`/api/*`): Node Route Handlers, JSON.

---

## 5. Tech Stack Decisions & Rationale

| Layer | Choice | Version (2026) | Why |
|-------|--------|----------------|-----|
| **Language** | **TypeScript (strict)** | 5.6+ | Type safety across DB → API → UI; shared Zod schemas. |
| **Framework** | **Next.js (App Router)** | 15.x | File-based routing, RSC, ISR, Image Optimization, Vercel-native, great SEO. Alternative: Remix — but Vercel + Next is best for this team's current hosting. |
| **Styling** | **Tailwind CSS v4** + `tailwind-merge` + `clsx` | 4.3 | Already in use; upgrade to proper build with `tailwind.config.ts`. |
| **DB** | **PostgreSQL 16** | 16 | Widely hosted (Neon/Supabase/Vercel Postgres). JSONB for flexible PPE specs. |
| **ORM** | **Prisma** (or Drizzle) | 6.x | Prisma: best DX, migrations, seed, type-gen. Drizzle alternative if you prefer SQL-first. This plan uses **Prisma**. |
| **Auth** | **Auth.js (NextAuth) v5** | 5.x | Credentials + OAuth (Google) for admins; adapters for Prisma. |
| **Validation** | **Zod** 3.x + `zod-form-data` | - | Single source for client + server validation; generates TS types. |
| **Email** | **Resend** (primary) + **Nodemailer/Zoho fallback** | - | Resend has better deliverability + audit; keep nodemailer as fallback. |
| **Rate limit** | **Upstash Redis** + `@upstash/ratelimit` | - | Durable, edge-compatible, replaces in-memory Map. Fallback to in-memory if Redis not configured. |
| **File storage** | **Vercel Blob** or **S3** | - | For uploaded blog/service/PPE images; replaces `assets/images` static commits. |
| **Search** | **Postgres `tsvector` + `pg_trgm`** (later: Meilisearch) | - | No extra infra day-1; full-text on blog/PPE/services. |
| **Testing** | **Vitest**, **Playwright**, `testing-library` | - | Reuse existing `@playwright/test` dep; add Vitest for unit. |
| **Lint/Format** | **ESLint (flat)**, **Prettier**, `tsc --noEmit` in CI | - | Enforced in CI + husky/lint-staged. |
| **CI/CD** | **GitHub Actions + Vercel** | - | Preview deploys, `prisma migrate deploy` on promotion. |
| **Monitoring** | **Vercel Logs + Sentry** | - | Error tracking for API; Web Vitals. |

> **Node version:** 20 LTS (Vercel default). **Package manager:** `pnpm` (recommended) or `npm`.

---

## 6. Data Model — PostgreSQL + Prisma

### 6.1 ER Overview

```
User ──< Session, Account
User ──< AuditLog
Service ──< Project (optional FK)
Service ──< Quote (serviceId)
Industry ──< ServiceIndustry (M:N) >── Service
PpeCategory ──< PpeProduct
BlogPost (author User) ──< BlogTag via BlogPostTag >── BlogTag
Quote, ContactMessage (lead tables, no user FK)
Setting (site-wide KV)
```

### 6.2 Prisma Schema (`prisma/schema.prisma`) — Authoritative

```prisma
generator client { provider = "prisma-client-js" }

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role { ADMIN EDITOR VIEWER }
enum QuoteStatus { NEW CONTACTED QUOTED WON LOST SPAM }
enum ContactStatus { NEW REPLIED ARCHIVED SPAM }
enum PostStatus { DRAFT PUBLISHED ARCHIVED }

model User {
  id            String   @id @default(cuid())
  name          String?
  email         String   @unique
  emailVerified DateTime?
  image         String?
  passwordHash  String?  // for Credentials; null if OAuth only
  role          Role     @default(EDITOR)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  accounts      Account[]
  sessions      Session[]
  posts         BlogPost[] @relation("PostAuthor")
  auditLogs     AuditLog[]
}

model Account { // Auth.js
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([provider, providerAccountId])
}

model Session { // Auth.js
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken { // Auth.js
  identifier String
  token      String   @unique
  expires    DateTime
  @@unique([identifier, token])
}

model Service {
  id          String   @id @default(cuid())
  slug        String   @unique // e.g. mechanical-engineering
  title       String
  summary     String   @db.Text
  body        String   @db.Text // MDX/HTML stored; rendered via RSC
  icon        String?  // lucide icon name
  heroImage   String?  // blob URL
  sortOrder   Int      @default(0)
  isPublished Boolean  @default(true)
  seoTitle    String?
  seoDesc     String?  @db.Text
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  industries  ServiceIndustry[]
  projects    Project[]
  quotes      Quote[]
}

model Industry {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  description String?  @db.Text
  image       String?
  sortOrder   Int      @default(0)
  isPublished Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  services    ServiceIndustry[]
}

model ServiceIndustry {
  serviceId  String
  industryId String
  service    Service  @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  industry   Industry @relation(fields: [industryId], references: [id], onDelete: Cascade)
  @@id([serviceId, industryId])
}

model PpeCategory {
  id          String   @id @default(cuid())
  slug        String   @unique // head-protection, eye-face, etc.
  name        String   // Head Protection
  label       String?  // Category 01
  description String?  @db.Text
  sortOrder   Int      @default(0)
  isPublished Boolean  @default(true)
  products    PpeProduct[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model PpeProduct {
  id          String      @id @default(cuid())
  slug        String      @unique
  categoryId  String
  category    PpeCategory @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  name        String
  description String      @db.Text
  image       String?     // blob URL
  badge       String?     // EN 397 certified, etc.
  specs       Json?       // { standard: "ANSI Z89.1", ... }
  sortOrder   Int         @default(0)
  isPublished Boolean     @default(true)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  @@index([categoryId])
}

model Project {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  summary     String   @db.Text
  body        String?  @db.Text
  serviceId   String?
  service     Service? @relation(fields: [serviceId], references: [id], onDelete: SetNull)
  image       String?
  gallery     Json?    // string[] blob URLs
  location    String?  // Nairobi, Kenya
  completedAt DateTime?
  isFeatured  Boolean  @default(false)
  isPublished Boolean  @default(true)
  seoTitle    String?
  seoDesc     String?  @db.Text
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model BlogPost {
  id          String     @id @default(cuid())
  slug        String     @unique // blog-safety-boots etc. (keep legacy slugs)
  title       String
  excerpt     String     @db.Text
  body        String     @db.Text // MDX
  coverImage  String?
  status      PostStatus @default(DRAFT)
  publishedAt DateTime?
  authorId    String?
  author      User?      @relation("PostAuthor", fields: [authorId], references: [id], onDelete: SetNull)
  seoTitle    String?
  seoDesc     String?    @db.Text
  viewCount   Int        @default(0)
  tags        BlogPostTag[]
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  @@index([status, publishedAt])
}

model BlogTag {
  id    String @id @default(cuid())
  slug  String @unique
  name  String
  posts BlogPostTag[]
}

model BlogPostTag {
  postId String
  tagId  String
  post   BlogPost @relation(fields: [postId], references: [id], onDelete: Cascade)
  tag    BlogTag  @relation(fields: [tagId], references: [id], onDelete: Cascade)
  @@id([postId, tagId])
}

// Leads — persisted form submissions
model Quote {
  id         String      @id @default(cuid())
  name       String
  company    String?
  email      String
  phone      String?
  serviceId  String?
  service    Service?    @relation(fields: [serviceId], references: [id], onDelete: SetNull)
  serviceRaw String?     // raw label if not matched
  message    String      @db.Text
  status     QuoteStatus @default(NEW)
  source     String?     // page path / UTM
  ip         String?
  userAgent  String?     @db.Text
  // anti-spam signals
  honeypot   String?
  formTimeMs Int?
  createdAt  DateTime    @default(now())
  updatedAt  DateTime    @updatedAt
  @@index([status, createdAt])
  @@index([email])
}

model ContactMessage {
  id        String        @id @default(cuid())
  name      String
  email     String
  phone     String?
  message   String        @db.Text
  status    ContactStatus @default(NEW)
  source    String?
  ip        String?
  userAgent String?       @db.Text
  honeypot  String?
  formTimeMs Int?
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt
  @@index([status, createdAt])
}

model AuditLog {
  id        String   @id @default(cuid())
  userId    String?
  user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  action    String   // e.g. quote.status.update, post.publish
  entity    String   // Quote, BlogPost, ...
  entityId  String?
  meta      Json?
  ip        String?
  createdAt DateTime @default(now())
  @@index([entity, entityId])
}

model Setting {
  key       String   @id // site.name, site.phone, seo.defaultTitle, etc.
  value     String   @db.Text
  updatedAt DateTime @updatedAt
}
```

**Indices & extensions to add via raw SQL migration:**

```sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS unaccent;
-- Full-text search on blog posts
ALTER TABLE "BlogPost" ADD COLUMN search_vector tsvector;
CREATE INDEX blog_search_idx ON "BlogPost" USING GIN (search_vector);
-- trigram indexes for PPE/service search
CREATE INDEX ppe_product_name_trgm ON "PpeProduct" USING GIN (name gin_trgm_ops);
```

### 6.3 Seed Plan

- **Services (6):** mechanical-engineering, electrical-engineering, industrial-maintenance, cctv-installation, safety-solutions, project-management — seeded from current `service/*.html` + `services.html`.
- **Industries (8+):** manufacturing, construction, energy-utilities, mining, logistics-warehousing, healthcare-commercial, government, food-processing, infrastructure.
- **PPE:** 8 categories + 32 products from `ppe-products.html`.
- **Projects (6):** manufacturing-plant-upgrade, power-system-installation, mining-maintenance, electrical-infrastructure, safety-ppe-rollout, cctv-surveillance.
- **Blog (6):** `blog-*.html` migrated to MDX; preserve legacy slugs (`blog-safety-boots`, etc.) so existing indexed URLs keep working via redirect or native route (see §10).
- **Admin user:** `admin@dynatecltd.com` (must change password on first login).

---

## 7. API Design

All APIs are **Next.js Route Handlers** under `src/app/api/*`, validated with **Zod**, returning `{ success, data?, error?, message? }`.

### 7.1 Public APIs (no auth, rate-limited)

| Method | Path | Purpose | Body / Query | Notes |
|--------|------|---------|--------------|-------|
| `POST` | `/api/quotes` | Submit quote form | `{name, company?, email, phone?, serviceSlug?, message, honeypot?, formTimeMs?}` | Persists to `Quote`, sends email (Resend), `201` on success, `400` validation, `429` rate-limited, honeypot → `200` fake success. |
| `POST` | `/api/contacts` | Submit contact form | `{name, email, phone?, message, ...}` | Same pattern → `ContactMessage`. |
| `GET` | `/api/services` | List published services | `?q=&industry=` | Public read; cached. |
| `GET` | `/api/services/[slug]` | Service detail | - |  |
| `GET` | `/api/projects` | Projects (filterable) | `?featured=true&service=` |  |
| `GET` | `/api/ppe` | PPE catalog | `?category=&q=` |  |
| `GET` | `/api/blog` | Blog index | `?q=&tag=&page=&pageSize=` | Full-text search. |
| `GET` | `/api/blog/[slug]` | Blog post | - | Includes `viewCount` increment (debounced). |
| `GET` | `/api/search` | Global search | `?q=` | Searches services, projects, PPE, posts. |
| `POST` | `/api/newsletter` *(optional)* | Subscribe | `{email}` | If you add newsletter later. |

**Legacy compat:** Keep `POST /api/send-email` as a thin shim that maps old `type=quote|contact` + `service` fields to new handlers and returns legacy `{success, message, errors}` shape for 3 months, then deprecate. Also keep rewrite `"/send-email" → "/api/send-email"` in `next.config`.

### 7.2 Admin APIs (auth + RBAC)

Prefix: `/api/admin/*` — all require `ADMIN` or `EDITOR` (viewers read-only). Examples:

- `CRUD /api/admin/services[/:id]`, `/api/admin/industries`, `/api/admin/ppe/categories`, `/api/admin/ppe/products`, `/api/admin/projects`, `/api/admin/blog/posts`, `/api/admin/blog/tags`, `/api/admin/quotes`, `/api/admin/contacts`, `/api/admin/users`, `/api/admin/settings`.
- `POST /api/admin/revalidate` — on-demand ISR revalidation for a path/tag after publish.
- `GET /api/admin/analytics/overview` — counts: quotes by status/day, contacts, popular posts (from `viewCount`).

### 7.3 Validation — Shared Zod Schemas (`src/lib/validators/*`)

```ts
// src/lib/validators/quote.ts
export const quoteSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).regex(/^[0-9+()\[\]\s.\-]{7,30}$/).optional().or(z.literal("")),
  serviceSlug: z.string().optional(),
  message: z.string().trim().min(10).max(5000),
  honeypot: z.string().optional(), // must be empty
  formTimeMs: z.number().int().optional(),
  source: z.string().max(500).optional(),
});
```

Same for `contactSchema`, `blogPostSchema`, etc. Schemas are imported both client-side (React Hook Form + `zodResolver`) and server-side.

### 7.4 Rate Limiting & Anti-Spam

- **Durable rate limit:** Upstash Redis `Ratelimit.slidingWindow(5, "10 m")` per IP per endpoint. Fallback to in-memory `Map` if `UPSTASH_REDIS_REST_URL` missing (dev).
- **Honeypot** (`website` field) + **minimum submit time** (2s) → silent `200` fake success (already in legacy; preserve).
- **Optional Turnstile/hCaptcha:** env-toggled `TURNSTILE_SECRET_KEY`; if set, verify token server-side.
- **Email verification:** optional double-opt-in for newsletter only, not for quote/contact.

---

## 8. Frontend Architecture

### 8.1 Framework: Next.js App Router (TS strict)

**Why Next over Vite SPA:** SEO-critical marketing site needs SSR/SSG, `next/image`, `next/font`, metadata API, sitemap generation, ISR, and Vercel's edge cache — all absent in a pure SPA. Keeps the "static-site speed" with dynamic DB power.

### 8.2 Route Map → Legacy URL Preservation

| Legacy URL (clean) | Next Route | Data Source | Rendering |
|--------------------|------------|-------------|-----------|
| `/` | `app/(site)/page.tsx` | `Service` (featured 6), `Project` (featured 3), `Industry` (4) | ISR |
| `/about` | `app/(site)/about/page.tsx` | Static + `Setting` | ISR |
| `/services` | `app/(site)/services/page.tsx` | `Service.findMany({where:{isPublished}})` | ISR |
| `/service/[slug]` (×6) | `app/(site)/service/[slug]/page.tsx` | `Service.findUnique({slug})` | ISR + `generateStaticParams` |
| `/industries` | `app/(site)/industries/page.tsx` | `Industry` | ISR |
| `/projects` | `app/(site)/projects/page.tsx` | `Project` | ISR |
| `/ppe-products` | `app/(site)/ppe-products/page.tsx` | `PpeCategory` + `PpeProduct` | ISR |
| `/blog` | `app/(site)/blog/page.tsx` | `BlogPost` (published, paginated) | ISR |
| `/blog-[slug]` (legacy flat) | `app/(site)/blog/[slug]/page.tsx` *with flat-slug compat* | `BlogPost` | ISR — **legacy flat slugs keep working** (see §10). Alternative pretty route `/blog/[slug]` also accepted via redirect. |
| `/quote` | `app/(site)/quote/page.tsx` | `Service` (select options) + form | ISR + client form |
| `/contact` | `app/(site)/contact/page.tsx` | `Setting` (address/phone/map) + form | ISR |
| `/404` | `app/not-found.tsx` | — | Static |
| `/admin/*` | `app/(admin)/admin/*` | Prisma (auth-gated) | SSR (no cache) |
| `/api/*` | `app/api/*` | — | Route Handlers |

> **Legacy flat blog slugs** like `/blog-safety-boots` are supported via `next.config.ts` rewrites + `generateStaticParams` returning those exact slugs. Do **not** break existing indexed URLs. Canonicals stay as `https://dynatecltd.com/blog-safety-boots` for old posts; new posts can use `https://dynatecltd.com/blog/<slug>` and you 301 flat→nested after 3 months if desired.

### 8.3 Component Architecture

```
src/
  app/
    (site)/               # public marketing layout (header/footer)
      layout.tsx          # root layout, fonts, metadata, skip-link
      page.tsx            # home
      about/page.tsx
      services/page.tsx
      service/[slug]/page.tsx
      industries/page.tsx
      projects/page.tsx
      ppe-products/page.tsx
      blog/page.tsx
      blog/[slug]/page.tsx
      quote/page.tsx
      contact/page.tsx
    (admin)/admin/
      layout.tsx          # admin shell, sidebar, auth guard
      page.tsx            # dashboard (metrics)
      services/ ...
      ppe/ ...
      blog/ ...
      quotes/ ...
      contacts/ ...
      users/ ...
      settings/page.tsx
    api/
      quotes/route.ts
      contacts/route.ts
      admin/.../route.ts
      send-email/route.ts # legacy shim
  components/
    ui/                   # button, input, select, textarea, card, toast, dialog (shadcn/ui)
    site/                 # Header, Footer, MobileMenu, Hero, ServiceCard, ProjectCard, PpeCard, BlogCard, Breadcrumbs, SkipLink
    forms/                # QuoteForm, ContactForm (React Hook Form + Zod)
    admin/                # DataTable, RichEditor (TipTap/MDX), ImageUploader, StatusBadge
  lib/
    prisma.ts             # singleton PrismaClient
    auth.ts               # Auth.js config
    validators/           # zod schemas (shared)
    email/                # resend.ts, templates/*
    ratelimit.ts          # upstash wrapper
    seo.ts                # buildMetadata, jsonLd helpers
    utils.ts              # cn(), formatDate, etc.
  styles/
    globals.css           # Tailwind v4 entry
  hooks/
  types/
```

### 8.4 Styling

- **Tailwind CSS v4** with `tailwind.config.ts`, `postcss.config.js`, `globals.css` using `@import "tailwindcss"`. Delete the old pre-compiled `assets/css/style.css`; generate at build time.
- **Design tokens preserved:** `--brand: 148 85% 32%` (`#0f766e` / teal), `--steel: 220 14% 22%` etc. from current `:root` — copy into `globals.css`.
- **shadcn/ui** for accessible primitives (Button, Dialog, Table, Toast). Keeps current aesthetic but with proper a11y.
- **next/font** for `Inter` + `Bebas Neue` (already used as `--font-heading` / `--font-body`), self-hosted, no external `fonts.gstatic.com` preconnect needed.

### 8.5 Forms (Client)

- **React Hook Form + Zod** (`@hookform/resolvers/zod`) for `QuoteForm` and `ContactForm`.
- Shared anti-bot injection still happens but now typed; `formTimeMs` measured from mount.
- On submit → `POST /api/quotes` or `/api/contacts` (JSON, not FormData). Show inline field errors + accessible toast (`role="status"` `aria-live="polite"` via `sonner` or custom).
- Buttons show `Sending…` + disabled state; on success reset + toast.

### 8.6 Images

- Migrate `assets/images/*` to **Vercel Blob** (or keep as `/public/images` for static, but Blob is preferred for CMS uploads).
- Use `next/image` everywhere: automatic WebP/AVIF, `sizes`, `priority` for hero, `loading="lazy"` by default.
- Add `width`/`height` or `fill` to eliminate CLS.

---

## 9. Security Hardening

| Concern | Current | Target |
|---------|---------|--------|
| **Secrets** | `.env` with live Zoho pass committed history | **Rotate Zoho `info@` password immediately**; use `DATABASE_URL`, `RESEND_API_KEY`, `AUTH_SECRET`, `UPSTASH_*`, `BLOB_READ_WRITE_TOKEN` in **Vercel Env** (never commit). Add `.env` to `.gitignore` (already) + use `t3-env` or `zod` env validation on boot that fails fast if missing. |
| **Auth** | None | **Auth.js** Credentials (hashed with `bcrypt`/`argon2`) + optional OAuth. Middleware protects `/admin/*` + `/api/admin/*`. Roles: `ADMIN` (all), `EDITOR` (CRUD content, triage leads), `VIEWER` (read-only). |
| **CSRF** | Same-origin Referer check only | **Auth.js CSRF** + `SameSite=Lax` cookies. For public forms, use **double-submit cookie** or Turnstile token (no CSRF needed for unauthed JSON POST, but check `Origin` still). |
| **Rate limiting** | In-memory Map per instance | **Upstash Redis sliding window** (5/10m per IP per endpoint). Return `429` with `Retry-After`. Also add **global 60 req/min IP limit** at middleware. |
| **Validation** | Partial (JS endpoint) | **Zod strict** on every API; `company` length, `serviceSlug` allow-list from DB, `message` 10–5000, `phone` regex, `email` format + MX check optional. Escape nothing in DB (parameterized), but **escape in email HTML** (keep `escapeHtml`). |
| **Headers** | Set in `vercel.json` | Keep + enforce in `next.config.ts` `headers()` : `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, **tightened CSP**: `default-src 'self'; script-src 'self' 'unsafe-inline' (next) + vercel.live; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self' https://*.vercel-insights.com; frame-src https://www.google.com;` |
| **File uploads** | None | **Validate MIME + size (5MB)**, scan ext allow-list (`jpg, png, webp, avif`), generate unique keys, store via Vercel Blob with `contentType`. |
| **Audit trail** | None | Every admin mutation → `AuditLog` row (who, what, when, IP, before/after). |
| **Dependency hygiene** | `nodemailer 7.x`, `playwright 1.60` | `npm audit` in CI, `dependabot` weekly, `pnpm audit`. |
| **Git history** | Burned password | Run **BFG Repo-Cleaner** or `git filter-repo` to purge `Nairobi@2026` from history before making repo public. |

---

## 10. SEO Preservation & Improvements

### 10.1 Preservation (non-negotiable)

- **Keep all 23 clean URLs exactly** as in `sitemap.xml:1-24`. If Next route changes shape (e.g. `/blog/[slug]` vs `/blog-safety-boots`), add **rewrites** so old URL still serves with `200`, and canonical points at whichever you declare primary.
- **301 matrix:** Any page that *does* move (advise to move none initially) gets a `redirects()` entry in `next.config.ts` with `permanent: true`.
- **Headers parity:** `cleanUrls: true`, `trailingSlash: false` in `next.config` to match `vercel.json:3-4` + `.htaccess` behavior.
- **Auto-generate from DB:** `app/sitemap.ts` (Next Metadata) and `app/robots.ts` reading `Service`, `Project`, `PpeCategory`, `Industry`, `BlogPost` (published) tables — no more manual `sitemap.xml` edits.

### 10.2 Improvements

- **Metadata API:** `generateMetadata()` per route with unique `title`, `description`, `canonical`, `openGraph`, `twitter`, `keywords`. Keep existing OG image `assets/images/meta.jpg` but add per-type images (service hero, blog cover, PPE category).
- **`site.webmanifest`** → `app/manifest.ts`.
- **JSON-LD:** `Organization` + `LocalBusiness` + `WebSite` (home), `Service` (service pages), `BlogPosting` (posts), `BreadcrumbList` (inner), `ItemList` (services, PPE), `ContactPage` — emitted via `lib/seo.ts` helpers.
- **RSS:** `app/rss.xml/route.ts` for blog (`/rss.xml` + `/feed.xml` alias).
- **Hreflang:** not needed (en-only) but stub ready.
- **Internal linking:** auto related posts/projects at bottom of detail pages (by tag/industry).

---

## 11. Performance Overhaul

| Area | Action | Expected Impact |
|------|--------|-----------------|
| **Images** | `next/image` + Vercel Blob + AVIF/WebP + `sizes`, `priority` on hero, lazy elsewhere | LCP −40%, CLS 0 |
| **Fonts** | `next/font` self-host `Inter` + `Bebas Neue` with `display: swap` | Eliminate `preconnect` + CLS |
| **CSS** | Tailwind v4 JIT build (purge), remove 1700-line precompiled artifact | CSS ~30kB → ~18kB gz |
| **JS** | RSC (zero JS for static sections), code-split admin, `dynamic()` for heavy editor | TTI −35% |
| **Caching** | `fetch` with `revalidateTag`, ISR 1h, `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400` on public pages; `no-store` on admin/api | TTFB < 200ms edge |
| **Assets** | `Cache-Control: public, max-age=2592000, immutable` on `/images/*` + fonts | Repeat visits instant |
| **Bundle** | `next/bundle-analyzer` in CI, limit `maxEntrypointSize` | Prevent regressions |

**Targets:** Lighthouse Perf ≥ 95, A11y ≥ 95, SEO 100, Best Practices 100 (mobile, 4G).

---

## 12. Overhaul & Improvement Backlog

Beyond parity, ship these value-adds (prioritized):

**P0 (launch with):**
- Admin CRUD for Services, Projects, PPE (categories+products), Industries, Blog Posts, Quotes/Contacts triage + CSV export.
- Persisted leads + email notifications (Resend) + retry queue (DB flag + cron).
- Search (global + per-section) via Postgres FTS.
- Sitemap/RSS auto-generation.
- Auth + RBAC + audit log.

**P1 (fast-follow, 2–4 weeks post-launch):**
- **PPE quick-quote:** "Add to inquiry" basket → single quote with multiple PPE items.
- **Project gallery lightbox** + video embeds.
- **Related content** engine (tag/industry similarity).
- **Analytics:** Plausible or GA4 + Vercel Web Analytics + conversion events (`quote_submit`, `contact_submit`).
- **Newsletter** (if requested) — `Subscriber` table + Resend broadcast.
- **Turnstile** on forms (env toggle).
- **Image re-compression pipeline** (sharp, WebP generation on upload).

**P2 (later):**
- Multi-user editorial workflow (draft → review → publish) with scheduled publish (`publishedAt` cron).
- Activity feed / notifications in admin.
- i18n (EN/SW).
- Public API with API keys for partners.
- AI-assisted blog drafting (owner opt-in).

---

## 13. Project Structure (Proposed)

```
dynatecs/                          # repo root (rename to dynatec-platform if desired)
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts                   # seeds services, industries, ppe, projects, blog, admin user
├── public/
│   ├── favicon.ico
│   ├── robots.txt (generated)    # or app/robots.ts
│   └── images/                   # legacy static fallback (new uploads go to Blob)
├── src/
│   ├── app/
│   │   ├── (site)/               # public routes
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── service/[slug]/page.tsx
│   │   │   ├── industries/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── ppe-products/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── blog/[slug]/page.tsx
│   │   │   ├── quote/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   └── ... 
│   │   ├── (admin)/admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── services/...
│   │   │   ├── ppe/...
│   │   │   ├── projects/...
│   │   │   ├── blog/...
│   │   │   ├── quotes/...
│   │   │   ├── contacts/...
│   │   │   └── settings/page.tsx
│   │   ├── api/
│   │   │   ├── quotes/route.ts
│   │   │   ├── contacts/route.ts
│   │   │   ├── search/route.ts
│   │   │   ├── admin/*           # protected
│   │   │   └── send-email/route.ts # legacy shim
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── manifest.ts
│   │   ├── rss.xml/route.ts
│   │   ├── not-found.tsx         # 404
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                   # shadcn
│   │   ├── site/                 # Header, Footer, Hero, etc.
│   │   ├── forms/                # QuoteForm, ContactForm
│   │   └── admin/                # DataTable, Editor, Uploader
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── validators/
│   │   │   ├── quote.ts
│   │   │   ├── contact.ts
│   │   │   ├── service.ts
│   │   │   └── blog.ts
│   │   ├── email/
│   │   │   ├── resend.ts
│   │   │   └── templates/
│   │   ├── ratelimit.ts
│   │   ├── seo.ts
│   │   └── utils.ts
│   ├── hooks/
│   └── types/
├── tests/
│   ├── unit/
│   └── e2e/                      # playwright
├── .env.example
├── .env                          # gitignored
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
├── package.json
└── vercel.json                   # headers, rewrites, crons
```

**Key renames vs legacy:**
- `assets/js/main.js` → `src/components/site/*` + `src/components/forms/*` (typed React).
- `assets/components/header.html` / `footer.html` → `src/components/site/Header.tsx` / `Footer.tsx` (no fetch-injection hack).
- `api/send-email.js` → `src/app/api/quotes/route.ts` + `contacts/route.ts` (legacy shim kept).
- `assets/css/style.css` (compiled) → `src/app/globals.css` (source, built by Tailwind).
- `sitemap.xml` / `robots.txt` (static) → `src/app/sitemap.ts` / `robots.ts` (dynamic from DB).

---

## 14. Migration Strategy (Zero-Downtime)

1. **Freeze legacy content audit** — snapshot all 23 HTML files + images + current `sitemap.xml` into `legacy/` archive branch for diffing.
2. **Scaffold new app** in same repo on feature branch `feat/ts-overhaul` — keep legacy files untouched so Vercel continues serving `main` while you build.
3. **DB provisioning** — create Neon/Supabase/Vercel Postgres (free tier OK for start). Set `DATABASE_URL` locally + in Vercel preview env.
4. **Prisma init + migrate + seed** — `prisma migrate dev --name init`, then `prisma db seed` with all legacy content parsed into DB (script `scripts/parse-legacy.ts` that reads old HTML and extracts titles, bodies, images).
5. **Build parity pages** — implement `(site)` routes one by one, visually diffing against legacy (`playwright` screenshot comparison). Preserve every CSS class/tailwind token initially so design is pixel-identical.
6. **Forms dual-write (staging)** — point new forms at new API; legacy `/api/send-email` shim forwards to new handlers so old pages (if still deployed) don't lose leads.
7. **Cutover** — merge `feat/ts-overhaul` → `main`. Vercel auto-deploys. Keep `.htaccess` (for Apache fallback if ever moved) and add `next.config.ts` redirects mirroring it.
8. **Smoke tests** — hit every URL in old `sitemap.xml` with `curl -I` expecting `200`; check `POST /api/quotes` + `POST /api/contacts` persist + email.
9. **Decommission legacy static files** — after 1 week of stable traffic, delete old `*.html`, `api/send-email.js`, `assets/components/*` (keep `assets/images` as fallback or migrate to Blob).
10. **Purge secrets from history** — BFG pass on `main` + force-push (coordinate with team; requires re-clone).

---

## 15. Implementation Roadmap (Phases)

> Estimates assume 1 full-stack dev (or 2 devs halves the time). Adjust for your team.

### Phase 0 — Foundation (2–3 days)

- [ ] Init Next.js 15 + TypeScript strict + ESLint/Prettier + `pnpm` + `tailwind.config.ts` + `globals.css` (migrate brand tokens).
- [ ] Configure `next.config.ts` (headers mirroring `vercel.json`, `images.remotePatterns` for Blob, rewrites for legacy `/send-email` and `/blog-*`).
- [ ] Prisma init + `DATABASE_URL` + first migration + `lib/prisma.ts` singleton.
- [ ] Env validation (`src/lib/env.ts` with Zod, fails fast).
- [ ] Seed infrastructure + legacy parse script.
- [ ] Root layout (`app/layout.tsx`), `Header`/`Footer` React components, `SkipLink`, `MobileMenu` (ported from `main.js:39-84`), `FooterYear` (no JS fetch hack).
- [ ] Deploy preview to Vercel (empty DB, layout shell only) — verify headers/CPS.

**Exit criteria:** `pnpm build` passes, preview URL serves layout shell, DB connected.

### Phase 1 — Public Site Parity (6–8 days)

- [ ] Migrate **all public pages** to `(site)` routes with ISR; pull content from Prisma (seeded). Keep exact copy/images initially.
- [ ] `next/image` migration for all `assets/images/*`; add `priority` to hero images (`index.html:121`, `about` hero, etc.).
- [ ] Metadata + canonical + OG + JSON-LD per page via `generateMetadata` + `lib/seo.ts` (preserve `https://dynatecltd.com/*` canonicals).
- [ ] `app/sitemap.ts` + `app/robots.ts` + `app/manifest.ts` + `app/rss.xml/route.ts`.
- [ ] `not-found.tsx` (port `404.html`).
- [ ] Visual regression: Playwright screenshots vs legacy (23 routes).
- [ ] Lighthouse audit → fix CLS/width-height issues.

**Exit criteria:** Every public URL from legacy sitemap renders identically (content + SEO tags) from DB; Lighthouse ≥ 90.

### Phase 2 — Leads & Persistence (3–4 days)

- [ ] Implement `Quote` + `ContactMessage` tables + Zod validators + `POST /api/quotes` + `POST /api/contacts` handlers with durable rate limit (Upstash or in-memory fallback), honeypot + timing trap, IP capture, `source` (referer/UTM).
- [ ] Email sending via **Resend** (preferred) with HTML templates mirroring legacy `api/send-email.js:211-219`; fallback to Nodemailer/Zoho if `RESEND_API_KEY` missing.
- [ ] Store → then send (never lose lead if SMTP fails; flag `emailSent` bool, retry via cron).
- [ ] Port `QuoteForm` + `ContactForm` to `React Hook Form + Zod`, with `Sending…` state, inline field errors, `sonner` toasts (`role="status"`).
- [ ] Legacy shim `POST /api/send-email` → delegates to new handlers, returns legacy shape.
- [ ] E2E: Playwright submits both forms, asserts `201` + DB row + email in Resend logs (or mock in CI).

**Exit criteria:** Forms work end-to-end, leads persisted, email delivered, rate limit enforced.

### Phase 3 — Admin & Auth (5–7 days)

- [ ] Auth.js setup: `auth.ts`, `prisma` adapter, Credentials provider (bcrypt), optional Google OAuth, middleware guarding `/admin/*` + `/api/admin/*`.
- [ ] Roles (`ADMIN`/`EDITOR`/`VIEWER`) + RBAC helper + seed admin user.
- [ ] Admin shell: sidebar, breadcrumb, auth state, sign-out.
- [ ] CRUD pages (using shadcn `DataTable` + `Dialog` + `RichEditor` TipTap):
  - Services (slug, title, summary, body MDX, icon, heroImage, industries, sort, publish)
  - Industries, PPE categories/products (8 cats, 32 products), Projects, Blog posts/tags, Quotes/Contacts triage, Users, Settings (site phone/email/address/social).
- [ ] Image uploader → Vercel Blob (or S3) with preview, `next/image` URLs.
- [ ] Server Actions or Route Handlers for mutations + Zod validation + `revalidatePath`/`revalidateTag` on publish.
- [ ] Audit log writes on every mutation.
- [ ] CSV export for quotes/contacts.

**Exit criteria:** Non-dev can fully manage site content + triage leads via `/admin` without touching code.

### Phase 4 — Search, SEO Polish & Perf Hardening (2–3 days)

- [ ] Postgres FTS + `pg_trgm` search: `/api/search` + site header search UI + blog/PPE filters.
- [ ] Related content (by tag/industry) on service/blog/project pages.
- [ ] ISR on-demand revalidation endpoint + admin "Publish" triggers it.
- [ ] Perf pass: `next/font`, `next/image` audit, bundle analyzer, edge caching headers.
- [ ] Security headers audit (CSP nonce via `next/script` if needed).

**Exit criteria:** Search works, related content shows, Lighthouse 95+, `vercel.json` headers validated via `curl -I`.

### Phase 5 — Cutover, Testing & Docs (2–3 days)

- [ ] E2E suite: Playwright covers nav, forms (valid/invalid/honeypot/rate-limit), admin CRUD, auth, search.
- [ ] Unit: Zod validators, email templates, rate limiter.
- [ ] Link-integrity scan: crawl all internal `href`/`src` → 200.
- [ ] Grep gate: ensure no secret in repo (`git log -S Nairobi` check).
- [ ] `README.md` rewrite (setup, env, DB, deploy, admin usage, cron).
- [ ] `IMAGES_MIGRATION.md` if moving to Blob.
- [ ] Cutover per §14 + 48h monitoring (Vercel logs, Sentry, Uptime).

**Total estimate:** ~3–4 weeks solo; ~2 weeks with 2 devs.

---

## 16. DevOps, Environments & Deployment

### 16.1 Environments

| Env | Branch | DB | URL | Purpose |
|-----|--------|----|-----|---------|
| **Local** | `feat/*` | Local Postgres (Docker) or Neon branch | `http://localhost:3000` | Dev |
| **Preview** | PR branch | Neon branch / Vercel Postgres preview | `https://*.vercel.app` | PR reviews, E2E |
| **Production** | `main` | Neon prod / Vercel Postgres prod | `https://dynatecltd.com` | Live |

### 16.2 Environment Variables (authoritative list)

```ini
# .env.example — copy to .env locally; set in Vercel Dashboard → Settings → Environment Variables
DATABASE_URL=postgresql://user:pass@host:5432/dynatec?sslmode=require
DIRECT_URL=postgresql://user:pass@host:5432/dynatec?sslmode=require  # for Neon pooling if needed

# Auth
AUTH_SECRET= # openssl rand -base64 32
AUTH_URL=https://dynatecltd.com
# Optional OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Email (pick one; Resend preferred)
RESEND_API_KEY=re_...
SMTP_HOST=smtp.zoho.com
SMTP_PORT=465
SMTP_USER=info@dynatecltd.com
SMTP_PASS= # rotated! never commit
MAIL_FROM=info@dynatecltd.com
MAIL_TO=info@dynatecltd.com

# Rate limiting (optional but recommended)
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...

# File storage
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...

# Turnstile (optional)
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=

# App
APP_ENV=production
NEXT_PUBLIC_SITE_URL=https://dynatecltd.com
NEXT_PUBLIC_SITE_NAME=Dynatec Industrial Solutions Ltd
```

### 16.3 Vercel Configuration

**`vercel.json`** (update for Next.js):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "installCommand": "pnpm install",
  "buildCommand": "prisma generate && next build",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https: blob:; connect-src 'self' https://*.vercel-insights.com; frame-src https://www.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'" }
      ]
    },
    {
      "source": "/images/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ],
  "rewrites": [
    { "source": "/send-email", "destination": "/api/send-email" },
    { "source": "/blog-:slug", "destination": "/blog/:slug" }
  ],
  "crons": [
    { "path": "/api/crons/retry-emails", "schedule": "*/15 * * * *" },
    { "path": "/api/crons/publish-scheduled", "schedule": "* * * * *" }
  ]
}
```

**`next.config.ts`** mirrors headers + `images.remotePatterns` for Blob/S3 + `redirects()` for any moved paths + `experimental.typedRoutes`.

### 16.4 Database Workflow

```bash
pnpm prisma migrate dev --name init   # local
pnpm prisma db seed                   # seeds legacy content
pnpm prisma generate
pnpm prisma migrate deploy            # prod (runs in Vercel build or post-deploy hook)
```

Use **Neon branching** or **Supabase branching** for preview DBs; Vercel Postgres auto-creates preview branches if you use Vercel Postgres.

### 16.5 `.htaccess` (kept for Apache compat, but Vercel is primary)

Keep minimal:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]
```

Next.js `cleanUrls` now handles it on Vercel; `.htaccess` is harmless if you ever serve static export somewhere else.

---

## 17. Testing Strategy

| Layer | Tool | What | Where in CI |
|-------|------|------|-------------|
| **Typecheck** | `tsc --noEmit` | Full strict type gate | `pnpm typecheck` on every push |
| **Lint/format** | ESLint, Prettier | `pnpm lint` + `prettier --check` | PR gate |
| **Unit** | Vitest | Zod schemas, email templates, `lib/*`, Prisma utils | `pnpm test` |
| **E2E** | Playwright (`@playwright/test` already installed) | Nav, forms (valid/invalid/honeypot/rate-limit 429), admin CRUD, auth, search, 404 | `pnpm test:e2e` on preview deploy |
| **A11y** | `axe-core` (Playwright) | Skip-link, form labels, toast `role=status`, color contrast | E2E |
| **Perf** | Lighthouse CI | Perf/A11y/SEO budgets (≥95) | Post-deploy on preview |
| **Link integrity** | `scripts/check-links.ts` | Crawl `sitemap.xml` → every `href`/`src` is 200 | Pre-merge |

**Seed for tests:** `prisma/seed.ts` exports `seedForTests()` that creates deterministic fixtures (use `NODE_ENV=test` DB or `DATABASE_URL_TEST`).

---

## 18. Observability, Analytics & Compliance

- **Logging:** Vercel Function logs + `pino` structured logs in Route Handlers; `AuditLog` table for admin actions.
- **Error tracking:** Sentry (`@sentry/nextjs`) — captures API 500s, admin errors, email failures.
- **Analytics:** Plausible (privacy-friendly, no cookie) or GA4 — track `quote_submit`, `contact_submit`, `ppe_inquiry`, `blog_view`. Add `vercel/analytics` for Web Vitals.
- **Uptime:** Better Stack / UptimeRobot on `/api/health` (returns `{ ok, db: "up", version }`).
- **Backups:** Neon/Supabase PITR enabled; weekly `pg_dump` to Vercel Blob/S3 via cron (`/api/crons/backup`).
- **GDPR-lite / KE DPA:** Persist IP only for rate-limit + audit (anonymize after 30d via cron), allow lead deletion via admin (right to be forgotten).

---

## 19. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| **SEO drop on cutover** | Traffic loss | Freeze URL scheme, auto sitemap from DB, 301 map, submit new sitemap in GSC day-0, monitor GSC coverage for 2 weeks. |
| **Secret still in git history** | Mailbox takeover | Rotate Zoho pass **today**, run BFG before public repo, rotate `AUTH_SECRET`, `RESEND_API_KEY` if exposed. |
| **DB cold start / Neon sleep** | First HIT slow | Use Neon `scale_to_zero=false` for prod, or Vercel Postgres (always warm); connection pooling via `DIRECT_URL`. |
| **Email deliverability (Zoho)** | Leads lost | Dual-provider: Resend primary, Zoho fallback; persist first, retry 3× via cron; admin can resend manually. |
| **Image migration breakage** | Broken `<img>` | Keep `public/images` as fallback for 30 days; script verifies every `image` DB field resolves (200). Use `next/image` `unoptimized=false` only after Blob confirmed. |
| **Admin scope creep** | Delay | Strict P0 scope at launch; P1/P2 tracked in GitHub Projects with labels. |
| **Tailwind v4 breaking change** | Styles regress | Lock `tailwindcss` version in `package.json`, snapshot `globals.css` compiled size in CI. |

---

## 20. Post-Launch Owner Actions

1. **Rotate Zoho mailbox password NOW** — old `Nairobi@2026` is burned (seen in `.env` on disk + likely git history). Update `SMTP_PASS` in Vercel env + local `.env`.
2. **Create production Postgres** (Neon/Supabase/Vercel) and set `DATABASE_URL` in Vercel env (Production + Preview).
3. **Set remaining Vercel env vars** (`AUTH_SECRET`, `RESEND_API_KEY`, `BLOB_READ_WRITE_TOKEN`, `UPSTASH_*`, optional `TURNSTILE_*`).
4. **Create admin user** — `pnpm prisma db seed` creates `admin@dynatecltd.com` / temp pass; log in at `https://dynatecltd.com/admin` and change password + enable 2FA if using OAuth.
5. **Verify domains in Vercel:** set `dynatecltd.com` as primary (www 308 → apex already configured; do not re-add www→apex redirect that caused loop in Rev.4).
6. **Submit sitemap:** `https://dynatecltd.com/sitemap.xml` in Google Search Console + Bing Webmaster.
7. **Wire analytics:** add Plausible/GA4 script via `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` or `NEXT_PUBLIC_GA_ID`.
8. **Test live forms:** submit a quote + contact, confirm DB row in `/admin/quotes` + email in inbox + Resend logs.
9. **Purge git history** (if repo will be public): `git filter-repo --invert-paths --path .env` or BFG on the leaked password, then force-push and re-clone.
10. **Schedule content review:** migrate any new static edits made to legacy HTML during build into the DB seed before cutover.

---

## 21. Appendix

### 21.1 Legacy → New Route Mapping (complete)

| Legacy file | Public URL | New App Route | DB Table |
|-------------|------------|---------------|----------|
| `index.html` | `/` | `app/(site)/page.tsx` | `Service`, `Project`, `Industry` (featured) |
| `about.html` | `/about` | `app/(site)/about/page.tsx` | `Setting` |
| `services.html` | `/services` | `app/(site)/services/page.tsx` | `Service` |
| `service/mechanical-engineering.html` | `/service/mechanical-engineering` | `app/(site)/service/[slug]/page.tsx` | `Service.slug=mechanical-engineering` |
| `service/electrical-engineering.html` | `/service/electrical-engineering` | same | `Service` |
| `service/industrial-maintenance.html` | `/service/industrial-maintenance` | same | `Service` |
| `service/cctv-installation.html` | `/service/cctv-installation` | same | `Service` |
| `service/safety-solutions.html` | `/service/safety-solutions` | same | `Service` |
| `service/project-management.html` | `/service/project-management` | same | `Service` |
| `industries.html` | `/industries` | `app/(site)/industries/page.tsx` | `Industry` |
| `projects.html` | `/projects` | `app/(site)/projects/page.tsx` | `Project` |
| `ppe-products.html` | `/ppe-products` | `app/(site)/ppe-products/page.tsx` | `PpeCategory` + `PpeProduct` |
| `blog.html` | `/blog` | `app/(site)/blog/page.tsx` | `BlogPost` |
| `blog-essential-ppe.html` | `/blog-essential-ppe` (legacy) | `app/(site)/blog/[slug]/page.tsx` (slug=`blog-essential-ppe`) | `BlogPost` |
| `blog-safety-boots.html` | `/blog-safety-boots` | same | `BlogPost` |
| `blog-preventive-maintenance.html` | `/blog-preventive-maintenance` | same | `BlogPost` |
| `blog-electrical-safety.html` | `/blog-electrical-safety` | same | `BlogPost` |
| `blog-workplace-safety.html` | `/blog-workplace-safety` | same | `BlogPost` |
| `blog-industrial-productivity.html` | `/blog-industrial-productivity` | same | `BlogPost` |
| `quote.html` | `/quote` | `app/(site)/quote/page.tsx` | `Service` (for select) + `Quote` |
| `contact.html` | `/contact` | `app/(site)/contact/page.tsx` | `Setting` + `ContactMessage` |
| `404.html` | `/*` (not found) | `app/not-found.tsx` | — |

### 21.2 Env Validation Example (`src/lib/env.ts`)

```ts
import { z } from "zod";
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  AUTH_SECRET: z.string().min(32),
  RESEND_API_KEY: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});
export const env = envSchema.parse(process.env);
```

### 21.3 Useful Commands

```bash
pnpm create next-app@latest dynatecs --typescript --tailwind --eslint --app --src-dir
pnpm add prisma @prisma/client zod @hookform/resolvers react-hook-form
pnpm add -D vitest @testing-library/react @testing-library/jest-dom
pnpm prisma init
pnpm prisma migrate dev --name init
pnpm prisma db seed
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
pnpm test && pnpm test:e2e
```

### 21.4 Prior Revisions (for reference — superseded)

- **Rev 1–4** described hardening the *static* site (`.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, `api/send-email.js` validation, `main.js` form consolidation). That work is **done and preserved**, but now subsumed into the TS/Postgres overhaul. Clean URLs, security headers, sitemap, and form anti-spam logic are carried forward into Next config + new Route Handlers.

### 21.5 Decision Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-09-03 | Next.js full-stack (A) over decoupled Express | One repo/deploy, best SEO, aligns with Vercel hosting already in use. |
| 2026-09-03 | Prisma over Drizzle | Team DX/migrations/seed; Drizzle remains viable swap (schema is SQL-compatible). |
| 2026-09-03 | Resend primary, Nodemailer fallback | Deliverability + audit; keeps Zoho investment. |
| 2026-09-03 | Upstash Redis for rate limiting | Edge-compatible durable limit; in-memory fallback for dev. |
| 2026-09-03 | Postgres FTS first, dedicated search later | Avoid extra infra day-1; upgrade to Meilisearch if FTS proves insufficient. |

---

**Next step:** Approve this plan, then run `Phase 0` scaffolding. Ping for a `TASKS.md` checklist or a `prisma/seed.ts` draft derived from current HTML.
