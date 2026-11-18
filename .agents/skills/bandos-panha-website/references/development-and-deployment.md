# Development, Docker & Deployment Guide

This reference outlines the development environment setup, containerized services, build verification, and production deployment runbooks for the **Bandos Panha School Website**.

---

## Environment Setup

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### Critical Environment Variables

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:phunkoko@localhost:5432/bandos_panha_school?schema=public` |
| `AUTH_SECRET` | Secret key for signing admin sessions | Long random 64-char string |
| `ADMIN_SESSION_TTL_HOURS` | Session expiry time in hours | `8` |
| `NEXT_PUBLIC_SITE_URL` | Public site domain (used for SEO & OG images) | `http://localhost:3000` (or `https://bandospanha.edu.kh`) |
| `ADMIN_DEFAULT_NAME` | Initial administrator display name | `Super Admin` |
| `ADMIN_DEFAULT_EMAIL` | Initial admin login email for seeding | `admin@bandospanha.edu.kh` |
| `ADMIN_DEFAULT_PASSWORD` | Initial admin login password for seeding | Secure temporary password |
| `UPLOAD_STORAGE` | Storage driver (`local` or `spaces`) | `local` |
| `LOCAL_UPLOAD_DIR` | Relative directory for local uploads | `.media/uploads` |

---

## Local Docker Stack

The repository includes a `docker-compose.yml` file to quickly spin up dependencies:
```bash
docker compose up -d
```

### Provided Services:
- **`postgres`**: PostgreSQL 16 on port `5432` (database `bandos_panha_school`, user `postgres`, password `phunkoko`).
- **`minio`**: S3-compatible MinIO server on ports `9000` (API) and `9001` (Web Console).
- **`redis`**: Redis 7 on port `6379`.
- **`mysql`**: Supplementary MySQL 8 container on port `3306`.

To stop services:
```bash
docker compose down
```

---

## Development & Build Verification

### Starting the Dev Server
The app uses Next.js 15 with **Turbopack**:
```bash
npm run dev
```
Accessible at:
- Public site: `http://localhost:3000`
- Admin CMS: `http://localhost:3000/admin`

### Build Verification Gate
Before committing or creating a pull request, run:
```bash
npm run deploy:check
```
This script executes:
1. `npm run db:validate` — ensures `prisma/schema.prisma` is syntactically correct.
2. `npm run lint` — regenerates the Prisma client and runs `tsc --noEmit` without emitting build files.
3. `npm run build` — runs the full production Turbopack compilation.

---

## Production Deployment Runbook

### Automatic Deployment Script (`scripts/deploy-production.sh`)
On a production server, deployments are orchestrated via:
```bash
bash scripts/deploy-production.sh
```

### Deployment Steps Executed:
1. Sources production environment variables from `.env.production`.
2. Installs clean dependencies: `npm ci --include=dev`.
3. Validates database schema: `npm run db:validate`.
4. Deploys pending migrations: `npm run db:migrate:deploy`.
5. Builds the Next.js production bundle: `npm run build`.
6. Restarts process manager:
   - If `PROCESS_MANAGER=systemd`: `sudo systemctl restart bandos-panha-school`
   - If `PROCESS_MANAGER=pm2`: `pm2 startOrReload ecosystem.config.cjs --env production`

### PM2 Configuration (`ecosystem.config.cjs`)
When managing with PM2:
```bash
pm2 start ecosystem.config.cjs --env production
pm2 save
```
Logs are automatically written to `logs/bandos-panha-school.error.log` and `logs/bandos-panha-school.out.log`.

---

## Database Backup & Restore Operations

### Database Backup
Back up the PostgreSQL database to a timestamped `.dump` archive:
```bash
npm run backup:db
# Or directly:
bash scripts/backup-postgres.sh
```
Dumps are created using `pg_dump -Fc` and stored in `backups/postgres/`.

### Database Restore
Restore from a specific backup file:
```bash
npm run restore:db /path/to/backup.dump
# Or directly:
bash scripts/restore-postgres.sh /path/to/backup.dump
```
> [!WARNING]
> Restoring a database drops and recreates schema tables. Ensure an active backup exists before restoring in production.
