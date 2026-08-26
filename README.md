# Bandos Panha School Website

A Next.js App Router application for Bandos Panha International School. It serves the public
school website and a login-protected admin CMS from a single application, backed by PostgreSQL.

> **Setting this up on a server?** Read **[INSTALLATION.md](./INSTALLATION.md)** — it covers
> everything from an empty Ubuntu server to a live HTTPS site, including environment variables,
> database setup, process management, backups, and troubleshooting. The same document is
> included as `Bandos-Panha-School-Installation-Guide.pdf`.

## Overview

- Public-facing school website for Bandos Panha International School in Cambodia
- Admin CMS at `/admin` for managing all public content, media, users, and settings
- Content, users, and settings stored in PostgreSQL through Prisma
- Media uploads stored on local disk or in S3-compatible object storage
- English and Khmer content support
- Responsive interface built with Tailwind CSS v4 and Motion-based animation

## Key Pages

- Home
- About Bandos Panha
- Government and Staff
- Awards and Certification
- Policies and Terms
- Khmer General Education
- English General Education
- Chinese General Education
- Admission
- Tuition Fee
- News and Events
- News Detail
- School Calendar
- All Campuses
- Campus Detail
- Contact Us

## Tech Stack

- React 19
- TypeScript 5
- Next.js 15 (App Router, Turbopack)
- PostgreSQL 14+
- Prisma 7 ORM
- Tailwind CSS 4
- Motion
- Lucide React
- AWS SDK v3 S3 client for object storage

## Getting Started

### Prerequisites

- Node.js 22 LTS (Node 20 LTS minimum)
- npm 10 or newer
- A PostgreSQL database, local or remote

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the environment

```bash
cp .env.example .env
```

Set at least `DATABASE_URL`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL`. Every variable is
documented in [INSTALLATION.md](./INSTALLATION.md).

### 3. Create the database schema

```bash
npm run db:migrate:deploy
npm run db:seed
```

The seed creates baseline roles, permissions, settings, navigation, and the first admin account
when `ADMIN_DEFAULT_EMAIL` and `ADMIN_DEFAULT_PASSWORD` are set in `.env`.

### 4. Start the development server

```bash
npm run dev
```

The site runs at `http://localhost:3000` and the admin CMS at `http://localhost:3000/admin`.

## Available Scripts

```bash
npm run dev                 # development server with Turbopack on port 3000
npm run build               # generate the Prisma client and build for production
npm run start               # run the production build on port 3000
npm run lint                # TypeScript type check
npm run clean               # remove .next and dist build output
npm run deploy:check        # validate schema, type check, and build
npm run deploy:production   # full production deployment (server only)
npm run db:generate         # regenerate the Prisma client
npm run db:validate         # validate prisma/schema.prisma
npm run db:migrate          # create and apply a migration (development only)
npm run db:migrate:deploy   # apply pending migrations (production)
npm run db:seed             # run the seed script
npm run db:studio           # open Prisma Studio
npm run backup:db           # database backup
npm run restore:db          # database restore
```

Run `npm run deploy:check` before pushing. It catches schema and type errors that would
otherwise fail the production build.

## Route Tree

```text
/
├─ /about
│  ├─ /about/bandos-panha
│  ├─ /about/government-and-staff
│  ├─ /about/award-and-certification
│  └─ /about/policies-and-terms
├─ /programs
│  ├─ /programs/khmer-general-education
│  ├─ /programs/english-general-education
│  └─ /programs/chinese-general-education
├─ /admission
├─ /tuition-fee
├─ /news-and-events
├─ /news-detail
├─ /school-calendar
├─ /campuses
│  └─ /campuses/[campusSlug]
├─ /contact
└─ /admin                   Login-protected content management
```

## Project Structure

```text
src/
  app/          Next.js App Router routes, layout, and global styles
    about/      About section routes
    programs/   Program section routes
    campuses/   Campus listing and dynamic campus detail route
    admin/      Admin CMS routes, protected by middleware.ts
    api/        Admin and media API endpoints
  components/   Reusable layout and section components, including the shared site shell
  site-pages/   Route content components consumed by App Router pages
  lib/          Server logic: auth, database access, media storage, per-section queries
  site-data/    Static seed data such as campuses
  i18n/         Public site translations
prisma/
  schema.prisma Database schema
  migrations/   Ordered SQL migrations
  seed.ts       Baseline roles, permissions, settings, and first admin
```

## Architecture Notes

- `src/app/layout.tsx` applies metadata, fonts, global styles, and the shared site shell
- `src/components/SiteShell.tsx` owns the global interactive shell state for the navbar and drawer
- `middleware.ts` protects every `/admin` route with a session cookie check
- `src/app/campuses/[campusSlug]/page.tsx` preserves the legacy campus detail URL structure
- Media is served through `/api/media/[mediaId]` rather than directly from disk, so status and
  permissions are enforced
- Motion-heavy and stateful route content is intentionally client-side where animation requires it

## Notes

- The Prisma client is generated at build time into `generated/prisma`, which is not committed.
  `npm run build` and `npm run lint` regenerate it automatically.
- Set `NEXT_PUBLIC_SITE_URL` to the public domain in production so Open Graph, Twitter metadata,
  `sitemap.xml`, and `robots.txt` resolve to the correct absolute URLs.
- Uploads are limited to 8 MB for images (JPEG, PNG, WebP, GIF, AVIF) and 15 MB for PDFs.
