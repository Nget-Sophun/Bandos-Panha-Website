# Architecture & Codebase Structure

This reference documents the structural design and component hierarchy of the **Bandos Panha School Website**.

---

## Directory Overview

```text
src/
├── app/                  # Next.js 15 App Router routes, layouts, and API handlers
│   ├── (public pages)    # Home, about, admission, campuses, news, programs, tuition, contact
│   ├── admin/            # Login-protected Admin CMS dashboard & modules
│   ├── api/              # Backend endpoints (/api/admin/*, /api/media/*, /api/contact)
│   ├── globals.css       # Tailwind CSS v4 root stylesheet & theme tokens
│   ├── layout.tsx        # Root HTML layout with fonts, metadata, and SiteShell
│   ├── page.tsx          # Public homepage
│   ├── robots.ts         # Dynamic robots.txt generation
│   └── sitemap.ts        # Dynamic sitemap.xml generation
├── components/           # Reusable UI components
│   ├── admin/            # Admin CMS building blocks (AdminShell, MediaPicker, AdminCard)
│   ├── news/             # News card and filter components
│   ├── SiteShell.tsx     # Global public navigation shell (Navbar + Drawer)
│   ├── Navbar.tsx        # Desktop & mobile navigation bar
│   ├── Drawer.tsx        # Mobile menu drawer
│   ├── Footer.tsx        # Public footer with campus links and school contact info
│   └── LanguageProvider  # React context for English/Khmer switching
├── i18n/                 # Public site dictionary (public-site-translations.ts)
├── lib/                  # Server-side business logic and utilities
│   ├── about-content/    # Queries and types for about subpages
│   ├── admin/            # Admin helper functions, redirects, navigation
│   ├── admission/        # Admission policies and application queries
│   ├── auth/             # Session verification, password hashing, permissions, rate-limit
│   ├── calendar/         # Academic calendar queries and filters
│   ├── campuses/         # Campus listings and slug resolution
│   ├── db/               # Prisma database singleton client (`client.ts`)
│   ├── home-content/     # Homepage banner and section data
│   ├── i18n/             # Language settings & language persistence
│   ├── inquiries/        # Contact form submission handling
│   ├── media/            # Media library and storage driver (Local & S3/Spaces)
│   ├── news/             # News articles queries and tag handlers
│   ├── programs/         # Educational program queries (Khmer, English, Chinese)
│   ├── settings/         # Site settings key-value store handlers
│   └── tuition/          # Tuition fees & scholarship queries
├── site-data/            # Static fallback data and initial campus fixtures
└── site-pages/           # Heavy page UI implementations consumed by App Router pages
```

---

## Routing Architecture

### Public Routes
- `/` - School home page with hero, statistics, learning areas, news highlight, and campus teaser.
- `/about/bandos-panha` - Mission, vision, core values, history.
- `/about/government-and-staff` - Leadership team, board members, academic staff.
- `/about/award-and-certification` - School accreditations and accolades.
- `/about/policies-and-terms` - Official school policies and terms of service.
- `/programs/khmer-general-education` - Cambodian national curriculum.
- `/programs/english-general-education` - Cambridge/International English curriculum.
- `/programs/chinese-general-education` - Trilingual Chinese curriculum.
- `/admission` - Admission criteria, process, and application submission.
- `/tuition-fee` - Detailed fee structure and payment terms.
- `/news-and-events` - School news listing with category filtering.
- `/news-detail?id=...` - Individual article detail view.
- `/school-calendar` - Academic calendar, term dates, and events.
- `/campuses` - Overview of all physical school branches.
- `/campuses/[campusSlug]` - Campus detail page (e.g., campus facilities, map, contacts).
- `/contact` - School contact information and inquiry message submission.

### Admin CMS Routes (`/admin`)
All admin routes are protected by `middleware.ts`:
- `/admin/login` - Administrator login authentication form.
- `/admin` - Dashboard summary with activity statistics and quick actions.
- `/admin/home` - Homepage banner and section content editor.
- `/admin/about` - About pages content management.
- `/admin/programs` - Academic curriculum management.
- `/admin/campuses` - Branch location, address, and facility management.
- `/admin/news` - News articles publishing workflow.
- `/admin/calendar` - Academic calendar events editor.
- `/admin/admission` - Admission information editor and applications.
- `/admin/tuition` - Tuition table and fee schedule management.
- `/admin/policies` - Policy documents and official downloads.
- `/admin/staff` - Staff directories and organizational charts.
- `/admin/awards` - Certifications and recognition records.
- `/admin/media` - Digital Asset Management (DAM) library.
- `/admin/users` - Admin user accounts and RBAC permission assignment.
- `/admin/settings` - Global site configuration and contact channels.

---

## Authentication & Route Protection

1. **`middleware.ts`**:
   - Matches all routes under `/admin/:path*`.
   - Excludes `/admin/login`.
   - Checks for the presence of the admin session cookie (`adminSessionCookieName` from `@/lib/auth/constants`).
   - If missing, redirects to `/admin/login?next=<current_path>`.

2. **Server-side Session Validation**:
   - Located in `src/lib/auth/session.ts`.
   - Validates session tokens against the database `Session` table.
   - Enforces TTL expiration (`ADMIN_SESSION_TTL_HOURS`, default 8 hours).
   - In API routes, access is verified using permission guards (`hasPermission(user, 'NEWS_CREATE')`, etc.).

---

## Layout & Component Hierarchy

- **Global Shell (`src/app/layout.tsx`)**:
  - Sets up root font, HTML `lang` attribute, metadata, and Open Graph defaults.
  - Injects `LanguageProvider` for client-side state.
  - Renders `<SiteShell>`, which manages the sticky header offset, desktop `<Navbar>`, and mobile `<Drawer>`.
- **Admin Shell (`src/components/admin/AdminShell.tsx`)**:
  - Provides a consistent sidebar navigation for all `/admin` routes.
  - Displays user profile, quick links, active section highlighting, and logout trigger.
  - Enforces uniform spacing, headers via `<AdminPageHeader>`, and breadcrumbs.
