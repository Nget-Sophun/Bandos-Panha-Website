# Bandos Panha School Website — Technical Installation Guide

This document is written for the technical team that will install, run, and maintain the
Bandos Panha School website on the school's own server. It assumes the source code has been
handed over as a Git repository or a source archive and that no part of the original
developer's infrastructure will be reused.

Everything required to bring the site up from an empty server is described here.

---

## 1. What the System Is

The website is a **single Next.js 15 application** that serves two things from one process:

| Part | URL | Description |
| --- | --- | --- |
| Public website | `/` | School information, programs, campuses, admission, news, calendar, contact |
| Admin CMS | `/admin` | Login-protected content management for the whole public site |

It stores content in **PostgreSQL** (through Prisma) and stores uploaded media (images, PDFs)
either on the server's local disk or in an S3-compatible object storage bucket.

### Architecture

```text
            HTTPS (443)                    localhost:3000
Browser  ─────────────►  Nginx  ─────────────────────────►  Next.js (Node.js)
                        (reverse proxy,                       │
                         TLS termination)                     ├──► PostgreSQL   (all content, users, sessions)
                                                              └──► Media storage (local disk OR S3-compatible bucket)
```

- Node.js runs the application; it is kept alive by **systemd** (recommended) or **PM2**.
- Nginx sits in front for TLS and to expose the app on ports 80/443.
- All admin routes are protected by session-cookie middleware (`middleware.ts`).
- Uploaded media is never served directly from disk; it is streamed through the app's
  `/api/media/[mediaId]` route so permissions and status are enforced.

### Technology Stack

| Component | Version |
| --- | --- |
| Node.js | 22 LTS recommended (20 LTS minimum) |
| Next.js | 15 (App Router, Turbopack) |
| React | 19 |
| TypeScript | 5.8 |
| Prisma ORM | 7 (with `@prisma/adapter-pg`) |
| PostgreSQL | 14 or newer (16 recommended) |
| Tailwind CSS | 4 |
| Object storage SDK | AWS SDK v3 S3 client (works with DigitalOcean Spaces, AWS S3, MinIO, Wasabi) |

---

## 2. What Is Included in the Handover

```text
Bandos-Panha-School/
├─ src/
│  ├─ app/               Next.js routes: public pages, /admin CMS, /api endpoints
│  ├─ components/        Shared UI components and the global site shell
│  ├─ site-pages/        Page content components used by the App Router
│  ├─ lib/               Server logic: auth, database, media, per-section queries
│  ├─ site-data/         Static seed data (campuses, etc.)
│  └─ i18n/              Public site translations (English / Khmer)
├─ prisma/
│  ├─ schema.prisma      Full database schema
│  ├─ migrations/        Ordered SQL migrations — apply these, never hand-edit the DB
│  └─ seed.ts            Baseline roles, permissions, settings, navigation, first admin
├─ scripts/
│  ├─ deploy-production.sh    One-command production deploy
│  ├─ backup-postgres.sh      Database backup (pg_dump, custom format)
│  └─ restore-postgres.sh     Database restore (pg_restore)
├─ public/               Static assets served as-is
├─ docs/deployment/      Runbook and production environment reference
├─ .github/workflows/    Optional GitHub Actions automatic deployment
├─ ecosystem.config.cjs  PM2 process definition (alternative to systemd)
├─ next.config.ts        Next.js configuration
├─ prisma.config.ts      Prisma CLI configuration
├─ middleware.ts         Admin route protection
├─ .env.example          Template for environment variables
└─ package.json          Dependencies and all npm scripts
```

### Not included, and why

| Item | Reason |
| --- | --- |
| `node_modules/` | Reinstall with `npm ci` — it is platform specific |
| `.next/` | Build output — regenerate with `npm run build` |
| `generated/prisma/` | Prisma client — regenerated automatically by `npm run build` |
| `.env` / `.env.production` | Contains secrets — you create your own (Section 5) |
| `.media/` | Uploaded files from the development environment |

> **Important:** because the Prisma client is generated at build time, `npm run build` must be
> run on the server after every code update. The `deploy-production.sh` script does this for you.

---

## 3. Server Requirements

### Minimum production server

| Resource | Minimum | Recommended |
| --- | --- | --- |
| OS | Ubuntu 22.04 LTS | Ubuntu 24.04 LTS |
| RAM | 2 GB | 4 GB (required if PostgreSQL runs on the same server) |
| CPU | 1 vCPU | 2 vCPU |
| Disk | 25 GB SSD | 50 GB SSD (more if using local media storage) |
| Network | Public IPv4, ports 80/443 open | Same, plus SSH restricted to known IPs |

### Required software

- Node.js 22 LTS and npm
- PostgreSQL 14+ server (local or managed) **and** the PostgreSQL **client tools**
  (`pg_dump`, `pg_restore`) on the app server — the backup and restore scripts need them
- Nginx
- Certbot (Let's Encrypt) for TLS
- Git (if deploying from a repository)
- `systemd` (present on Ubuntu by default) or PM2

### Prerequisites you must have ready

- A domain name with DNS control (e.g. `bandospanha.edu.kh`)
- SSH access to the server with a key pair
- If using object storage: bucket name, region, endpoint, access key, secret key
- Outbound internet access from the server during builds. `npm ci` fetches packages, and the
  Next.js build downloads the Kantumruy Pro and Noto Sans Khmer webfonts from Google Fonts.
  The build does **not** need a database connection — every content route renders on demand —
  but it will fail behind a firewall that blocks `fonts.googleapis.com`

---

## 4. Server Preparation

All commands are run over SSH as a user with `sudo`.

### 4.1 Update the system and install packages

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git nginx postgresql postgresql-contrib certbot python3-certbot-nginx ufw
```

### 4.2 Install Node.js 22 LTS

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

### 4.3 Create the deploy user and application directory

```bash
sudo adduser deploy
sudo usermod -aG sudo deploy
sudo mkdir -p /var/www/bandos-panha-school
sudo chown -R deploy:deploy /var/www/bandos-panha-school
```

All application commands from here on are run **as the `deploy` user**:

```bash
sudo -iu deploy
```

### 4.4 Configure the firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow "Nginx Full"
sudo ufw enable
sudo ufw status
```

### 4.5 Create the database and database user

If PostgreSQL runs on the same server:

```bash
sudo -u postgres psql
```

```sql
CREATE USER bandos_app WITH PASSWORD 'CHOOSE-A-STRONG-PASSWORD';
CREATE DATABASE bandos_panha_school OWNER bandos_app;
GRANT ALL PRIVILEGES ON DATABASE bandos_panha_school TO bandos_app;
\q
```

Keep a local PostgreSQL bound to `localhost` only (the default). If you use a **managed**
PostgreSQL service instead, create the database there and note the connection string; the
managed provider will usually require `?sslmode=require` at the end of `DATABASE_URL`.

Verify connectivity from the app server:

```bash
psql "postgresql://bandos_app:PASSWORD@localhost:5432/bandos_panha_school" -c "SELECT version();"
```

---

## 5. Deploy the Application

### 5.1 Put the source code on the server

**Option A — from a Git repository** (recommended, makes updates trivial):

```bash
cd /var/www/bandos-panha-school
git clone <your-repository-url> .
```

**Option B — from an archive:** upload the source archive with `scp`, then extract it into
`/var/www/bandos-panha-school`.

### 5.2 Create the production environment file

Create `/var/www/bandos-panha-school/.env.production`. This file is **never** committed to Git.

```bash
cd /var/www/bandos-panha-school
cp .env.example .env.production
nano .env.production
```

Complete reference of every variable the application reads:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NODE_ENV` | Yes | Must be `production` |
| `PORT` | Yes | Port the Node process listens on. `3000` unless changed |
| `NEXT_TELEMETRY_DISABLED` | No | Set to `1` to disable Next.js telemetry |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public HTTPS URL. Used for SEO metadata, `sitemap.xml`, `robots.txt`, Open Graph images |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Secret used to sign admin sessions. The app throws an error at admin login without it |
| `ADMIN_SESSION_TTL_HOURS` | No | Admin session lifetime in hours. Default `8` |
| `UPLOAD_STORAGE` | Yes | `local` or `spaces` (S3-compatible). Any other value is treated as `local` |
| `LOCAL_UPLOAD_DIR` | If local | Upload directory, relative to the app root. Default `.media/uploads` |
| `SPACES_ENDPOINT` | If spaces | Storage endpoint, e.g. `https://sgp1.digitaloceanspaces.com` |
| `SPACES_BUCKET` | If spaces | Bucket name |
| `SPACES_REGION` | If spaces | Region, e.g. `sgp1` or `us-east-1` |
| `SPACES_ACCESS_KEY_ID` | If spaces | Access key |
| `SPACES_SECRET_ACCESS_KEY` | If spaces | Secret key |
| `SPACES_KEY_PREFIX` | No | Folder prefix inside the bucket, e.g. `production` |
| `ADMIN_DEFAULT_NAME` | Seed only | Display name of the first admin created by the seed |
| `ADMIN_DEFAULT_EMAIL` | Seed only | Login email of the first admin |
| `ADMIN_DEFAULT_PASSWORD` | Seed only | One-time password for the first admin. **Remove after first login** |
| `SITE_URL` | No | Legacy fallback for `NEXT_PUBLIC_SITE_URL` |

A complete working example:

```bash
NODE_ENV="production"
PORT="3000"
NEXT_TELEMETRY_DISABLED="1"
NEXT_PUBLIC_SITE_URL="https://your-domain.example"

DATABASE_URL="postgresql://bandos_app:YOUR-DB-PASSWORD@localhost:5432/bandos_panha_school?schema=public"

AUTH_SECRET="PASTE-GENERATED-SECRET-HERE"
ADMIN_SESSION_TTL_HOURS="8"

UPLOAD_STORAGE="local"
LOCAL_UPLOAD_DIR=".media/uploads"

# Only needed when UPLOAD_STORAGE="spaces"
SPACES_ENDPOINT=""
SPACES_BUCKET=""
SPACES_REGION=""
SPACES_KEY_PREFIX=""
SPACES_ACCESS_KEY_ID=""
SPACES_SECRET_ACCESS_KEY=""

# First-seed only — delete these two lines after the first admin logs in
ADMIN_DEFAULT_NAME="Super Admin"
ADMIN_DEFAULT_EMAIL="admin@your-domain.example"
ADMIN_DEFAULT_PASSWORD="ONE-TIME-PASSWORD"
```

Generate a strong `AUTH_SECRET` on the server:

```bash
openssl rand -base64 48
```

Lock the file down:

```bash
chmod 600 /var/www/bandos-panha-school/.env.production
```

> **Format rules:** one `KEY="value"` per line, no `export` prefix, no spaces around `=`.
> The deploy script and the systemd unit both read this file directly.

### 5.3 First installation and build

```bash
cd /var/www/bandos-panha-school
set -a; . ./.env.production; set +a

npm ci --include=dev          # dev dependencies are required to build
npm run db:validate           # check the Prisma schema
npm run db:migrate:deploy     # create all tables from prisma/migrations
npm run db:seed               # roles, permissions, settings, navigation, first admin
npm run build                 # production build (also generates the Prisma client)
```

`npm run db:seed` creates the first Super Admin only when both `ADMIN_DEFAULT_EMAIL` and
`ADMIN_DEFAULT_PASSWORD` are set. It is safe to run once on a fresh database.

Quick smoke test before setting up the service:

```bash
npm run start
# in another terminal:
curl -I http://127.0.0.1:3000
```

Stop it with `Ctrl+C` once you see `HTTP/1.1 200 OK`.

### 5.4 Run the app as a systemd service

Create `/etc/systemd/system/bandos-panha-school.service`:

```ini
[Unit]
Description=Bandos Panha School Website
After=network.target postgresql.service

[Service]
Type=simple
User=deploy
Group=deploy
WorkingDirectory=/var/www/bandos-panha-school
EnvironmentFile=/var/www/bandos-panha-school/.env.production
ExecStart=/usr/bin/node node_modules/next/dist/bin/next start --port 3000
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal
SyslogIdentifier=bandos-panha-school

[Install]
WantedBy=multi-user.target
```

Enable and start it:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now bandos-panha-school
sudo systemctl status bandos-panha-school
```

To let the `deploy` user restart the service without a password prompt during deployments,
add a narrow sudoers rule with `sudo visudo -f /etc/sudoers.d/bandos-deploy`:

```text
deploy ALL=(root) NOPASSWD: /bin/systemctl restart bandos-panha-school, /bin/systemctl status bandos-panha-school
```

**PM2 alternative:** the repository also ships `ecosystem.config.cjs`. If your team prefers
PM2, install it with `sudo npm install -g pm2` and use `PROCESS_MANAGER=pm2` with the deploy
script. Use one process manager, not both.

### 5.5 Configure Nginx

Create `/etc/nginx/sites-available/bandos-panha-school`:

```nginx
server {
    listen 80;
    server_name your-domain.example www.your-domain.example;

    # Must be larger than the biggest allowed upload (PDFs up to 15 MB)
    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable it and reload:

```bash
sudo ln -s /etc/nginx/sites-available/bandos-panha-school /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

### 5.6 Issue the TLS certificate

Point the domain's `A` record at the server IP first and wait for DNS to propagate, then:

```bash
sudo certbot --nginx -d your-domain.example -d www.your-domain.example
sudo certbot renew --dry-run
```

Certbot rewrites the Nginx server block for HTTPS and installs an automatic renewal timer.

### 5.7 Verify the installation

```bash
sudo systemctl status bandos-panha-school
curl -I https://your-domain.example
curl -I https://your-domain.example/admin/login
```

Then check manually in a browser:

- [ ] Homepage loads over HTTPS with a valid certificate
- [ ] Public pages render: about, programs, admission, tuition, news, calendar, campuses, contact
- [ ] `/admin/login` loads and rejects wrong credentials
- [ ] The seeded admin account can log in
- [ ] An image uploads successfully in the admin Media library
- [ ] The uploaded image displays on a public page
- [ ] `https://your-domain.example/sitemap.xml` and `/robots.txt` show the correct domain

**Immediately after the first successful admin login:** change the admin password from inside
the CMS, then remove `ADMIN_DEFAULT_PASSWORD` (and optionally the other `ADMIN_DEFAULT_*`
lines) from `.env.production` and restart the service.

---

## 6. Media Storage

Choose **one** of the two modes with the `UPLOAD_STORAGE` variable.

### Local disk (`UPLOAD_STORAGE="local"`)

Files are written to `LOCAL_UPLOAD_DIR` (default `.media/uploads`) inside the app directory.

```bash
mkdir -p /var/www/bandos-panha-school/.media/uploads
chown -R deploy:deploy /var/www/bandos-panha-school/.media
```

Requirements:

- The directory must **never** be deleted during a deployment. Both the deploy script and the
  GitHub Actions workflow preserve `.media`, but verify this if you write your own deployment.
- Include this directory in your backup plan — the database only stores metadata, not file bytes.
- Do not expose the directory through Nginx. Media is served through the application route
  `/api/media/[mediaId]` so that status and permissions are enforced.

### S3-compatible object storage (`UPLOAD_STORAGE="spaces"`)

Works with DigitalOcean Spaces, AWS S3, MinIO, Wasabi, or any S3-compatible provider. Set
`SPACES_ENDPOINT`, `SPACES_BUCKET`, `SPACES_REGION`, `SPACES_ACCESS_KEY_ID`, and
`SPACES_SECRET_ACCESS_KEY`. `SPACES_KEY_PREFIX` optionally namespaces objects (useful when one
bucket serves both staging and production).

This is the better option when the site runs on more than one server or when the team uploads
media frequently. Enable bucket versioning or a lifecycle backup policy.

### Upload limits enforced by the application

| Type | Formats | Maximum size |
| --- | --- | --- |
| Images | JPEG, PNG, WebP, GIF, AVIF | 8 MB |
| Documents | PDF | 15 MB |

If you raise these limits in the code, raise `client_max_body_size` in Nginx to match.

---

## 7. The Admin CMS

The CMS is reachable at `https://your-domain.example/admin`. Every route under `/admin` is
protected by session middleware and redirects to `/admin/login` when there is no valid session.

Manageable sections:

| Section | Controls |
| --- | --- |
| Home | Homepage content blocks |
| About Bandos Panha | About page content |
| Government and Staff | Leadership and staff display |
| Awards | Award records and their publication status |
| Award and Certification | The awards page content |
| Policies | Policies and terms page |
| Programs | Khmer, English, and Chinese general education programs |
| Admission | Admission page content and submitted applications |
| Tuition | Tuition fee tables |
| News | News and events articles, including Khmer content |
| Calendar | School calendar entries |
| Campuses | Campus list and individual campus detail pages |
| Media | Central media library for images and PDFs |
| Translations | Public site English / Khmer strings |
| Settings | Site-wide settings |
| Users | Admin accounts, roles, and status |

### Roles created by the seed

| Role | Capability |
| --- | --- |
| Super Admin | Full access, including users and settings |
| Content Manager | Manage and publish most content |
| Editor | Draft, edit, upload media, submit for review |
| Viewer | Read-only access to the admin area |

Content follows a status workflow of `DRAFT` → `REVIEW` → `PUBLISHED` → `ARCHIVED`. Only
published content appears on the public site.

---

## 8. Routine Operations

### 8.1 Deploy an update

The repository includes a script that performs the whole sequence safely.

```bash
sudo -iu deploy
cd /var/www/bandos-panha-school
git fetch --all --prune
git checkout main
git pull --ff-only origin main

PROCESS_MANAGER=systemd SYSTEMD_SERVICE=bandos-panha-school npm run deploy:production
```

`scripts/deploy-production.sh` performs, in order:

1. Load `.env.production` (aborts if missing)
2. `npm ci --include=dev`
3. `npm run db:validate`
4. `npm run db:migrate:deploy`
5. `npm run build`
6. Optional `npm run db:seed` when `RUN_SEED=1`
7. Restart the process manager

Script variables you can override:

| Variable | Default | Purpose |
| --- | --- | --- |
| `APP_DIR` | `/var/www/bandos-panha-school` | Application directory |
| `ENV_FILE` | `$APP_DIR/.env.production` | Environment file to load |
| `PROCESS_MANAGER` | `systemd` | `systemd`, `pm2`, or `none` |
| `SYSTEMD_SERVICE` | `bandos-panha-school` | systemd unit name |
| `RUN_SEED` | `0` | Set to `1` to run the seed after building |

> **Always take a database backup before a deployment that includes new migrations.**

### 8.2 Database migrations

```bash
npm run db:migrate:deploy    # production — applies existing migrations only
```

Never run `npm run db:migrate` (`prisma migrate dev`) on production; it is a development
command that can create new migration files and prompt for a database reset.

To create a new migration during development:

```bash
npm run db:migrate -- --name describe_the_change
```

Commit the generated folder under `prisma/migrations/` and deploy it normally.

### 8.3 Backups

```bash
cd /var/www/bandos-panha-school
npm run backup:db
```

Dumps are written to `/var/backups/bandos-panha-school/postgres` in PostgreSQL custom format,
with 14-day retention. Override with `RETENTION_DAYS=30 npm run backup:db` or
`BACKUP_DIR=/other/path npm run backup:db`.

Schedule a nightly backup with `crontab -e` as the `deploy` user:

```cron
15 18 * * * cd /var/www/bandos-panha-school && /usr/bin/npm run backup:db >> /var/log/bandos-panha-db-backup.log 2>&1
```

Cambodia is UTC+7, so `18:15 UTC` runs at `01:15` local time.

A complete backup plan covers:

- [ ] Nightly database dump (above)
- [ ] A database dump before every migration deployment
- [ ] Copies stored **off the server** (object storage or another machine)
- [ ] Weekly full server snapshot
- [ ] Media: `.media/uploads` if local, or bucket versioning if using object storage
- [ ] A copy of `.env.production` kept in a secure password manager

### 8.4 Restore

```bash
cd /var/www/bandos-panha-school
RESTORE_CONFIRM=bandos-panha-school npm run restore:db -- /var/backups/bandos-panha-school/postgres/BACKUP.dump
```

To drop existing objects first:

```bash
RESTORE_CONFIRM=bandos-panha-school RESTORE_CLEAN=1 npm run restore:db -- /path/to/BACKUP.dump
```

The `RESTORE_CONFIRM` guard is intentional — the restore refuses to run without it. Afterwards:

```bash
npm run db:migrate:deploy
npm run build
sudo systemctl restart bandos-panha-school
```

Then verify the homepage, admin login, media library, and one content page.

### 8.5 Rollback

Code rollback:

```bash
cd /var/www/bandos-panha-school
git log --oneline -5
git checkout <previous-good-commit>
npm run deploy:production
```

Database rollback is riskier than code rollback. Prefer a forward fix for small,
non-destructive migration problems. If you must roll the database back: stop the service,
restore the last good dump, confirm the code commit matches that schema, rebuild, restart.

### 8.6 Logs and monitoring

```bash
sudo systemctl status bandos-panha-school
sudo journalctl -u bandos-panha-school -n 200 --no-pager
sudo journalctl -u bandos-panha-school -f          # live tail
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

With PM2 instead of systemd: `pm2 status`, `pm2 logs bandos-panha-school --lines 100`.

Worth monitoring: disk usage (media and backups grow), HTTPS certificate expiry, PostgreSQL
connection count, and process restart frequency.

---

## 9. Local Development Setup

For developers who will maintain the code.

### Requirements

- Node.js 22 LTS
- PostgreSQL running locally, or access to a development database
- Git

### Steps

```bash
git clone <your-repository-url>
cd Bandos-Panha-School
npm install
cp .env.example .env
```

Edit `.env` and set at minimum:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bandos_panha_school?schema=public"
AUTH_SECRET="any-long-random-string-for-development"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
UPLOAD_STORAGE="local"
```

Then:

```bash
npm run db:migrate:deploy   # create the schema
npm run db:seed             # baseline data and a development admin
npm run dev                 # http://localhost:3000
```

### All available npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server with Turbopack on port 3000 |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Run the production build on port 3000 |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) |
| `npm run clean` | Remove `.next` and `dist` (Windows/PowerShell) |
| `npm run deploy:check` | Validate schema, type check, and build — run before pushing |
| `npm run deploy:production` | Full production deployment (server only) |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:validate` | Validate `schema.prisma` |
| `npm run db:migrate` | Create and apply a migration (**development only**) |
| `npm run db:migrate:deploy` | Apply pending migrations (**production**) |
| `npm run db:seed` | Run the seed script |
| `npm run db:studio` | Open Prisma Studio, a database browser |
| `npm run backup:db` | Database backup |
| `npm run restore:db` | Database restore |

Run `npm run deploy:check` before every push. It catches schema and type errors that would
otherwise fail the production build.

---

## 10. Optional: Automatic Deployment via GitHub Actions

The repository includes `.github/workflows/deploy-digitalocean.yml`. On every push to `main` it
type-checks the code, packages the source without secrets or build output, uploads it to the
server, and runs `npm run deploy:production` there. It preserves `.env.production`, `logs`,
`.media`, `node_modules`, and `.next` on the server.

To enable it, add these **repository secrets** in GitHub under
*Settings → Secrets and variables → Actions*:

```text
DROPLET_HOST             = your server IP or hostname
DROPLET_USER             = deploy
DROPLET_SSH_PRIVATE_KEY  = a private SSH key authorized for that user
```

Optional **repository variables**:

```text
DROPLET_APP_DIR          = /var/www/bandos-panha-school
DROPLET_SYSTEMD_SERVICE  = bandos-panha-school
```

The workflow requires the passwordless `systemctl restart` sudoers rule from Section 5.4. If
you do not want automatic deployment, delete the `.github/workflows/` directory and deploy
manually with the commands in Section 8.1.

---

## 11. Security Checklist Before Going Live

- [ ] `AUTH_SECRET` is newly generated on your own server and is not any value from the
      development environment
- [ ] The database password is new and strong; the database user owns only this database
- [ ] `.env.production` is `chmod 600` and owned by `deploy`
- [ ] `ADMIN_DEFAULT_PASSWORD` has been removed after the first login and the first admin's
      password was changed inside the CMS
- [ ] HTTPS is active and `certbot renew --dry-run` succeeds
- [ ] The firewall allows only SSH, HTTP, and HTTPS
- [ ] SSH uses key authentication; password login is disabled in `/etc/ssh/sshd_config`
- [ ] PostgreSQL is bound to `localhost`, or restricted by the managed provider's firewall
- [ ] Object storage keys, if used, have write access only to the intended bucket
- [ ] Backups are running and a restore has been tested at least once
- [ ] Unnecessary admin accounts are removed and roles are assigned by least privilege

---

## 12. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `502 Bad Gateway` from Nginx | The Node process is not running | `sudo systemctl status bandos-panha-school`, then check `journalctl -u bandos-panha-school -n 100` |
| `AUTH_SECRET is required before using admin sessions` | `AUTH_SECRET` missing or not loaded | Set it in `.env.production`; confirm the systemd unit has the correct `EnvironmentFile`, then `daemon-reload` and restart |
| `DATABASE_URL is required` | Environment file not loaded by the script or service | Check the path in `EnvironmentFile` / `ENV_FILE` and the file's format (no `export`, no spaces around `=`) |
| Build fails with missing Prisma client | `prisma generate` did not run | `npm run db:generate`, then `npm run build` |
| `npm run build` fails on a fresh server | Dev dependencies not installed | Use `npm ci --include=dev`, not `npm ci --omit=dev` |
| Build fails with `module-not-found` errors pointing at `next/font/google` or `kantumruy_pro` | The build machine could not reach Google Fonts | The build downloads the Kantumruy Pro and Noto Sans Khmer webfonts. Allow outbound HTTPS to `fonts.googleapis.com` and `fonts.gstatic.com`, then rebuild. A transient network failure produces the same error, so retrying is worthwhile |
| Migrations fail to apply | Database user lacks privileges, or the DB is unreachable | Test with `psql "$DATABASE_URL"`; check `prisma migrate status` |
| Uploads fail with a size error | File exceeds the app limit or Nginx's | 8 MB images / 15 MB PDFs; raise `client_max_body_size` if you change the app limits |
| Uploaded media disappears after a deploy | `.media` was wiped by a custom deploy step | Preserve `.media` during deploys, or switch to object storage |
| SEO metadata or sitemap shows `localhost` | `NEXT_PUBLIC_SITE_URL` is wrong | Set the real HTTPS domain, rebuild, restart |
| Admin login loops back to the login page | Session cookie rejected — usually a scheme mismatch behind the proxy | Confirm Nginx sends `X-Forwarded-Proto $scheme` and that the site is accessed over HTTPS |
| Site is slow after deploy | Build not regenerated, or memory pressure | Rerun `npm run build`; check free RAM — 2 GB servers may need swap for builds |

To add swap on a small server (helps builds succeed on 2 GB RAM):

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

## 13. Handover Notes

Items the receiving team must set up or change — none of these carry over from development:

1. **All secrets are new.** `AUTH_SECRET`, the database password, the admin password, and any
   object storage keys must be generated by your team. No production secrets are contained in
   this source code.
2. **This is a fresh source copy with no Git history.** Run `git init`, commit, and push to your
   own repository to start tracking changes:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bandos Panha School website"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

3. **The GitHub Actions workflow is inert until you add your own secrets** (Section 10). It
   deploys nowhere without `DROPLET_HOST`, `DROPLET_USER`, and `DROPLET_SSH_PRIVATE_KEY`.
4. **`docs/deployment/` contains an earlier runbook** covering the same ground with a PM2-based
   flow. This document supersedes it; keep it only as background reference.
5. **`npm audit` reports advisories in build tooling.** The remaining findings come from
   `prisma` and `tsx` — the CLI and TypeScript runner used to build and migrate. They are
   development dependencies and are not part of the code that serves production traffic. Review
   them with your own security policy; `npm audit fix` will resolve most, but run
   `npm run deploy:check` afterwards to confirm nothing breaks. Upgrading Prisma to the latest
   7.x release clears several of them.
6. **DNS, TLS certificates, and the domain registrar account** must be under the school's own
   control.

### Post-installation confirmation

| Check | Done |
| --- | --- |
| Server provisioned with Node 22, PostgreSQL, Nginx, Certbot | ☐ |
| Database and database user created | ☐ |
| `.env.production` created with new secrets, `chmod 600` | ☐ |
| Migrations applied and seed run once | ☐ |
| Production build succeeds | ☐ |
| systemd service enabled and running | ☐ |
| Nginx reverse proxy configured, HTTPS issued | ☐ |
| Admin login works; first password changed; seed password removed | ☐ |
| Media upload and public display verified | ☐ |
| Nightly backup scheduled and one restore tested | ☐ |
| Firewall and SSH hardening applied | ☐ |
