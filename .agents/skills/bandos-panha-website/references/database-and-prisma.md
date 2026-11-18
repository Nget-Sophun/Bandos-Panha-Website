# Database & Prisma Guide

This reference details the database architecture, schema management, and migration workflows using **Prisma 7** and **PostgreSQL**.

---

## Prisma Setup & Custom Generator

The application uses **Prisma 7** with `@prisma/adapter-pg` for pooled PostgreSQL connections.

### Client Generation Output
In `prisma/schema.prisma`:
```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}
```

> [!IMPORTANT]
> The generated Prisma Client is located at `<project_root>/generated/prisma`, **not** `node_modules/@prisma/client`.
> Always import Prisma via the central singleton:
> ```ts
> import { prisma } from '@/lib/db';
> ```
> Direct access to generated types:
> ```ts
> import type { ContentStatus, User } from '../../../generated/prisma/client';
> ```

### Database Singleton (`src/lib/db/client.ts`)
The client uses `@prisma/adapter-pg` configured with `process.env.DATABASE_URL`. It attaches to `globalThis` in development to prevent exhausting PostgreSQL connection pools during Next.js Fast Refresh and Turbopack rebuilds.

---

## Core Database Models

| Category | Models | Purpose |
| :--- | :--- | :--- |
| **Auth & RBAC** | `User`, `Role`, `Permission`, `UserRole`, `RolePermission`, `Session` | System users, granular permission enforcement, and admin cookie sessions. |
| **Media Library** | `Media`, `MediaFolder`, `MediaTag`, `MediaTagAssignment` | Digital assets (images, PDFs) with metadata, dimensions, and tagging. |
| **Academic Content** | `Program`, `ProgramLevel`, `ProgramCurriculum`, `Campus`, `CampusFacility`, `CampusContact` | Educational pathways (Khmer, English, Chinese) and school campuses. |
| **News & Calendar** | `NewsArticle`, `NewsCategory`, `NewsTag`, `CalendarEvent`, `CalendarCategory` | Public announcements, school articles, term dates, and events. |
| **Admissions & Tuition** | `AdmissionRequirement`, `AdmissionStep`, `TuitionGrade`, `TuitionFee` | Enrollment instructions and fee schedules. |
| **Institutional Content** | `AboutSection`, `GovernmentStaff`, `AwardCertification`, `PolicyDocument` | School identity, leadership team, accreditations, and legal policies. |
| **System & Inquiries** | `Setting`, `ContactInquiry`, `AuditLog` | Dynamic key-value settings, public contact messages, and activity audit trails. |

---

## Migration & Schema Workflow

### Development Migrations
When changing `prisma/schema.prisma`:
1. Run syntax validation:
   ```bash
   npm run db:validate
   ```
2. Create and execute a migration:
   ```bash
   npm run db:migrate -- --name <migration_name>
   ```
   This automatically regenerates the client in `generated/prisma`.

### Production Migrations
In production environments (e.g. CI/CD or server deployment script):
```bash
npm run db:migrate:deploy
```
This applies all unapplied SQL migrations from `prisma/migrations/` sequentially without interactive prompts.

---

## Database Seeding

The seed script is configured in `package.json` and `prisma.config.ts`:
```bash
npm run db:seed
```
Located at `prisma/seed.ts` (executed via `tsx`).

### What `prisma/seed.ts` does:
1. **Roles & Permissions**: Creates default system roles (`SUPER_ADMIN`, `ADMIN`, `EDITOR`, `VIEWER`) and registers granular permission flags.
2. **Default Admin User**: If `ADMIN_DEFAULT_EMAIL` and `ADMIN_DEFAULT_PASSWORD` are present in `.env`, creates the super administrator account with bcrypt hashed password.
3. **Core Site Settings**: Seeds default site title, logo, contact emails, phone numbers, social links, and SEO defaults.
4. **Baseline Campuses & Programs**: Inserts initial school branches and curriculum tracks.

---

## Troubleshooting & Utilities

- **Prisma Studio**:
  ```bash
  npm run db:studio
  ```
  Opens Prisma Studio web interface on port 5555 for direct database inspection.

- **Client out of sync**:
  If TypeScript reports missing fields after schema changes or git pull:
  ```bash
  npm run db:generate
  ```
