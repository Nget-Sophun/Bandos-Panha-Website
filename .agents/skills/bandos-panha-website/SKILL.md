---
name: bandos-panha-website
description: >-
  Use this skill whenever working on, developing, modifying, debugging, or deploying the Bandos Panha School Website codebase (Next.js 15, Prisma 7, PostgreSQL, Tailwind CSS v4, Motion). It covers full-stack architecture, App Router patterns, DB migrations, media handling, bilingual content (EN/KH), admin CMS, and deployment workflows.
---

# Bandos Panha School Website Developer Guide

This skill provides comprehensive instructions, architectural guidelines, and standard operating procedures for the **Bandos Panha School Website**.

The project is a unified **Next.js 15 (App Router)** application serving both the public school website and a login-protected admin CMS at `/admin`, backed by **PostgreSQL** via **Prisma 7**.

---

## Quick Reference Commands

All primary tasks should be run using npm scripts:

| Task | Command | Description |
| :--- | :--- | :--- |
| **Start Dev** | `npm run dev` | Runs dev server with Turbopack on port 3000 |
| **Validate Schema** | `npm run db:validate` | Validates `prisma/schema.prisma` syntax and models |
| **Generate Prisma** | `npm run db:generate` | Generates Prisma client into `generated/prisma` |
| **Run Dev Migration** | `npm run db:migrate` | Creates and applies migrations in local development |
| **Deploy Migration** | `npm run db:migrate:deploy` | Applies pending migrations without schema prompts (production) |
| **Seed Database** | `npm run db:seed` | Seeds roles, permissions, site settings, and first admin |
| **Prisma Studio** | `npm run db:studio` | Opens visual GUI for browsing database records |
| **Lint & Typecheck** | `npm run lint` | Generates Prisma client and runs `tsc --noEmit` |
| **Full Build Check** | `npm run deploy:check` | Runs `db:validate` + `lint` + `build` (pre-push gate) |
| **Production Build** | `npm run build` | Regenerates Prisma client and builds Next.js with Turbopack |
| **Start Production** | `npm run start` | Starts production server on port 3000 |
| **Clean Output** | `npm run clean` | Deletes `.next` and `dist` build caches |
| **Database Backup** | `npm run backup:db` | Runs `scripts/backup-postgres.sh` (pg_dump) |
| **Database Restore** | `npm run restore:db` | Runs `scripts/restore-postgres.sh` (pg_restore) |

---

## Critical Codebase Rules & Gotchas

1. **Prisma Client Location**:
   - The Prisma client is output to `generated/prisma`, **not** `@prisma/client`.
   - In server code, always import the shared singleton from `@/lib/db`:
     ```ts
     import { prisma } from '@/lib/db';
     ```
   - If importing types directly from the generated client, import from `generated/prisma/client` or relative `../../../generated/prisma/client`.
   - Never run `tsc` or `next build` without running `npm run db:generate` first (handled automatically by `npm run build` and `npm run lint`).

2. **Media Delivery Architecture**:
   - Uploaded files are stored either in local disk (`.media/uploads`) or S3-compatible object storage (e.g., DigitalOcean Spaces or MinIO).
   - **Never serve user-uploaded media directly as static files from disk or public folder**.
   - All media files are streamed through `/api/media/[mediaId]` to enforce access control, permissions, and published status.
   - Size limits: **8 MB** for images (JPEG, PNG, WebP, GIF, AVIF) and **15 MB** for PDFs.

3. **Admin Route Protection**:
   - All `/admin/*` routes (except `/admin/login`) are protected by session cookie verification in `middleware.ts`.
   - Session cookies are verified with `AUTH_SECRET` and TTL configured by `ADMIN_SESSION_TTL_HOURS`.

4. **Bilingual Content (Khmer & English)**:
   - Public content must support both Khmer (`km`) and English (`en`).
   - UI static copy is located in `src/i18n/public-site-translations.ts`.
   - Dynamic DB models (e.g. `NewsArticle`, `Campus`, `Program`) support translated titles, descriptions, and slugs.

5. **Tailwind CSS v4 & Styling**:
   - Uses Tailwind CSS 4 with `@tailwindcss/postcss`.
   - Animations use the `motion` package (modern Framer Motion).
   - Core interactive shell state is owned by `src/components/SiteShell.tsx`.

---

## Standard Workflows

### 1. Database Schema Changes
1. Update `prisma/schema.prisma`.
2. Validate schema: `npm run db:validate`.
3. In development, generate migration: `npm run db:migrate`.
4. If working with seeded records, re-seed: `npm run db:seed`.
5. Check types across the app: `npm run lint`.

### 2. Adding / Modifying Public Pages
1. App Router page belongs in `src/app/<route>/page.tsx`.
2. Complex page presentation content goes into `src/site-pages/<feature>/`.
3. Page metadata, Open Graph, and Twitter tags should be declared in the App Router `page.tsx` or `layout.tsx` using `NEXT_PUBLIC_SITE_URL`.
4. Ensure interactive animation components utilize `'use client'` appropriately.

### 3. Adding / Modifying Admin CMS Modules
1. Route goes in `src/app/admin/<module>/page.tsx`.
2. Wrap content with `<AdminShell>` from `src/components/admin/AdminShell.tsx`.
3. Backing API endpoints go in `src/app/api/admin/<module>/route.ts`.
4. Use standard reusable components from `src/components/admin/`:
   - `AdminCard`, `AdminPageHeader`, `AdminSubmitButton`, `MediaPicker`, `AdminKhmerTranslationForm`.

### 4. Verification & Pre-Deployment Checklist
Always run the validation gate before pushing changes:
```bash
npm run deploy:check
```
Ensure:
- No TypeScript compiler errors (`tsc --noEmit`).
- Turbopack build finishes cleanly.
- Environment variables (`DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`) are present.

---

## Detailed References

For specialized architecture details, schemas, and operational runbooks, refer to:

- [Architecture & Codebase Structure](./references/architecture-and-codebase.md)
- [Database & Prisma Guide](./references/database-and-prisma.md)
- [Media & Content Management](./references/media-and-content-workflows.md)
- [Development, Docker & Deployment](./references/development-and-deployment.md)
