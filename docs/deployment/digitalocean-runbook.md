# DigitalOcean Deployment Runbook

Use this runbook when deploying the Bandos Panha School application to a DigitalOcean droplet. Do not deploy from this repository automatically; deployment starts only when an operator runs the commands on the droplet.

## One-Time Droplet Setup

1. Create an Ubuntu LTS droplet with SSH keys and backups enabled.
2. Point the domain DNS `A` record to the droplet IP.
3. Create the `deploy` user and application directory:

```bash
sudo adduser deploy
sudo usermod -aG sudo deploy
sudo mkdir -p /var/www/bandos-panha-school
sudo chown -R deploy:deploy /var/www/bandos-panha-school
```

4. Configure SSH security and firewall:

```bash
sudo ufw allow OpenSSH
sudo ufw allow "Nginx Full"
sudo ufw enable
```

5. Install runtime packages, Node.js LTS, PM2, Nginx, Certbot, Git, and PostgreSQL client tools.
6. Clone the repository:

```bash
sudo -iu deploy
git clone <repo-url> /var/www/bandos-panha-school
cd /var/www/bandos-panha-school
```

7. Create `/var/www/bandos-panha-school/.env.production` from `docs/deployment/production-environment.md`.
8. Configure Nginx and issue the Let's Encrypt certificate.

## Standard Deployment

Run as the `deploy` user:

```bash
cd /var/www/bandos-panha-school
git fetch --all --prune
git checkout main
git pull --ff-only origin main
npm run deploy:production
```

The deployment script performs:

1. Load `.env.production`.
2. Install dependencies with `npm ci --include=dev` so Next.js, Prisma, Tailwind, and TypeScript have all build-time tooling.
3. Validate the Prisma schema.
4. Apply pending migrations with `npm run db:migrate:deploy`.
5. Build the Next.js app.
6. Restart the configured production process manager.

Production currently uses the native systemd service:

```bash
PROCESS_MANAGER=systemd SYSTEMD_SERVICE=bandos-panha-school npm run deploy:production
```

PM2 remains supported by setting `PROCESS_MANAGER=pm2`.

## Automatic GitHub Deployment

The repository includes `.github/workflows/deploy-digitalocean.yml`.

On every push to `main`, GitHub Actions will:

1. Check out the repository.
2. Install dependencies.
3. Run Prisma validation and TypeScript checks.
4. Package the app without secrets, dependencies, build output, or media uploads.
5. Upload the archive to the droplet.
6. Extract it into `/var/www/bandos-panha-school` while preserving `.env.production`, `logs`, `.media`, `node_modules`, and `.next`.
7. Run `npm run deploy:production` on the droplet with `PROCESS_MANAGER=systemd`, using the droplet's real `.env.production` for migrations and the production build.
8. Verify the homepage and admin login page respond over HTTPS.

Required GitHub repository secrets:

```text
DROPLET_HOST=<your droplet IP or hostname>
DROPLET_USER=<your deploy user>
DROPLET_SSH_PRIVATE_KEY=<private SSH key that can log in as the deploy user>
```

The workflow also accepts `DROPLET_SSH_KEY` for the private key, but `DROPLET_SSH_PRIVATE_KEY` is preferred.

Optional GitHub repository variables:

```text
DROPLET_APP_DIR=/var/www/bandos-panha-school
DROPLET_SYSTEMD_SERVICE=bandos-panha-school
```

The droplet needs a sudoers rule allowing the deploy user to restart and inspect only the `bandos-panha-school` systemd service without an interactive password. Keep that rule narrow.

## First Production Seed

Only seed production when the team intentionally wants baseline roles, permissions, settings, navigation, and the first admin account.

Before the first seed, set these variables in `.env.production`:

```bash
ADMIN_DEFAULT_NAME="Super Admin"
ADMIN_DEFAULT_EMAIL="admin@example.com"
ADMIN_DEFAULT_PASSWORD="replace-with-a-one-time-password"
```

Then run:

```bash
RUN_SEED=1 npm run deploy:production
```

After confirming the admin can log in, remove or blank `ADMIN_DEFAULT_PASSWORD` from `.env.production`.

## Database Migration Notes

Production migrations must use:

```bash
npm run db:migrate:deploy
```

Do not run `npm run db:migrate` or `prisma migrate dev` on production. Those commands are for development and can create new migration files.

Before deployments that include migrations:

1. Create a database backup.
2. Review the migration SQL in `prisma/migrations`.
3. Confirm there are no destructive data changes without a restore plan.
4. Apply migrations through the deployment script.
5. Check application logs and one admin page after deploy.

Recommended pre-migration backup:

```bash
npm run backup:db
```

If a migration fails, do not repeatedly rerun it blindly. Capture the error, check `prisma migrate status`, and decide whether to fix forward or restore from backup.

## Backup Procedure

For database backups:

```bash
cd /var/www/bandos-panha-school
npm run backup:db
```

The backup script writes custom-format dumps to:

```text
/var/backups/bandos-panha-school/postgres
```

Default retention is 14 days. Override it when needed:

```bash
RETENTION_DAYS=30 npm run backup:db
```

Recommended schedule:

- Daily database dump.
- Before every migration deployment.
- Weekly droplet snapshot or DigitalOcean backup.
- Spaces bucket lifecycle/versioning or separate media backup if using Spaces.
- Upload directory backup if using local uploads.

Example cron entry:

```cron
15 18 * * * cd /var/www/bandos-panha-school && /usr/bin/npm run backup:db >> /var/log/bandos-panha-db-backup.log 2>&1
```

Cambodia is UTC+7, so `18:15 UTC` is `01:15` the next day in Cambodia.

## Restore Procedure

Restores should be tested before launch and rehearsed again after any major schema change.

To restore into the database configured by `.env.production`:

```bash
cd /var/www/bandos-panha-school
RESTORE_CONFIRM=bandos-panha-school npm run restore:db -- /var/backups/bandos-panha-school/postgres/backup.dump
```

For a restore that cleans existing objects first:

```bash
RESTORE_CONFIRM=bandos-panha-school RESTORE_CLEAN=1 npm run restore:db -- /var/backups/bandos-panha-school/postgres/backup.dump
```

After restore:

```bash
npm run db:migrate:deploy
npm run build
pm2 restart bandos-panha-school --update-env
```

Then verify the public homepage, admin login, media library, and a representative content page.

## Post-Deploy Verification

Run:

```bash
pm2 status bandos-panha-school
pm2 logs bandos-panha-school --lines 100
curl -I https://your-domain.example
curl -I https://your-domain.example/admin/login
```

Manual checks:

- Homepage renders over HTTPS.
- Admin login page loads and rejects invalid credentials.
- Admin login accepts a valid account.
- News, campuses, programs, tuition, calendar, and contact pages render.
- One media item can be read through the app.
- No new errors appear in PM2 or Nginx logs.

## Rollback

Code rollback:

```bash
cd /var/www/bandos-panha-school
git log --oneline -5
git checkout <previous-good-commit>
npm run deploy:production
```

Database rollback:

1. Stop the PM2 app if the broken schema can serve bad writes.
2. Restore the last known good database dump.
3. Check migrations and app commit compatibility.
4. Rebuild and restart the app.

Database rollback is riskier than code rollback. Prefer forward fixes for small non-destructive migration issues.
