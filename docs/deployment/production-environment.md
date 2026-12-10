# Production Environment

This document captures the production settings for the Bandos Panha School Next.js app on a DigitalOcean droplet. It expands the plan in `docs/development/digitalocean-deployment-plan.md`.

## Server Requirements

Recommended first production droplet:

- Ubuntu 24.04 LTS or current Ubuntu LTS.
- 2 GB RAM minimum. Use 4 GB RAM if the admin team will upload media often or if PostgreSQL runs on the same droplet.
- 1 shared CPU minimum.
- 50 GB SSD minimum when using local PostgreSQL and local uploads.
- SSH key access only.
- DigitalOcean droplet backups enabled.
- Firewall open only for SSH, HTTP, and HTTPS.

Install these packages:

```bash
sudo apt update
sudo apt install -y git nginx postgresql postgresql-contrib certbot python3-certbot-nginx
```

Install Node.js LTS and PM2:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

Install PostgreSQL client tools even when using DigitalOcean Managed PostgreSQL because backup and restore scripts require `pg_dump` and `pg_restore`.

## Application Paths

Use these paths unless operations decides otherwise:

```text
Application: /var/www/bandos-panha-school
Production env: /var/www/bandos-panha-school/.env.production
PM2 logs: /var/www/bandos-panha-school/logs
PostgreSQL backups: /var/backups/bandos-panha-school/postgres
Local uploads, if used: /var/www/bandos-panha-school/.media/uploads
```

Create the deploy user and app directory:

```bash
sudo adduser deploy
sudo usermod -aG sudo deploy
sudo mkdir -p /var/www/bandos-panha-school
sudo chown -R deploy:deploy /var/www/bandos-panha-school
```

## Required Environment Variables

Create `.env.production` on the droplet only. Do not commit it.

```bash
NODE_ENV="production"
PORT="3000"
NEXT_TELEMETRY_DISABLED="1"
NEXT_PUBLIC_SITE_URL="https://your-domain.example"

DATABASE_URL="postgresql://USER:PASSWORD@EP_HOST-pooler.REGION.aws.neon.tech/DB_NAME?sslmode=require&channel_binding=require"
DIRECT_DATABASE_URL="postgresql://USER:PASSWORD@EP_HOST.REGION.aws.neon.tech/DB_NAME?sslmode=require&channel_binding=require"

AUTH_SECRET="generate-a-long-random-secret"
ADMIN_SESSION_TTL_HOURS="8"

UPLOAD_STORAGE="cloudinary"
LOCAL_UPLOAD_DIR=".media/uploads"

CLOUDINARY_URL="cloudinary://API_KEY:API_SECRET@CLOUD_NAME"
CLOUDINARY_FOLDER=""
```

Generate `AUTH_SECRET` on the droplet:

```bash
openssl rand -base64 48
```

## Optional First Admin Seed

Only set these before the first intentional seed. Remove them or keep them empty after the first Super Admin account is created.

```bash
ADMIN_DEFAULT_NAME="Super Admin"
ADMIN_DEFAULT_EMAIL="admin@example.com"
ADMIN_DEFAULT_PASSWORD="replace-with-a-one-time-password"
```

The seed script creates or updates the first admin when both `ADMIN_DEFAULT_EMAIL` and `ADMIN_DEFAULT_PASSWORD` are present. Change the password through the admin workflow after launch.

## Database Choice

Preferred launch setup: Neon PostgreSQL (with pooled `DATABASE_URL` and direct `DIRECT_DATABASE_URL` for Prisma migrations and backups).

Use local PostgreSQL only when budget or simplicity requires it. If local PostgreSQL is used, keep it bound to localhost, use a dedicated database user, and include database dumps in off-droplet backups.

## Media Storage Choice

Preferred launch setup: Cloudinary with `UPLOAD_STORAGE="cloudinary"` and `CLOUDINARY_URL`.

Local uploads are supported with `UPLOAD_STORAGE="local"`, but the upload directory must be backed up and must not be deleted during deployments. Use the app-level media API rather than exposing the upload directory directly through Nginx.

## Nginx Reverse Proxy

Use this server block as a starting point before running Certbot:

```nginx
server {
    listen 80;
    server_name your-domain.example www.your-domain.example;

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

Enable HTTPS:

```bash
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d your-domain.example -d www.your-domain.example
sudo certbot renew --dry-run
```

Set `client_max_body_size` above the largest allowed upload. The app currently allows images up to 8 MB and PDFs up to 15 MB, so 20 MB is the recommended minimum.

## Process Management

Production currently uses native systemd:

```text
Service: bandos-panha-school
Unit file: /etc/systemd/system/bandos-panha-school.service
Port: 3001
```

The deployment script loads `.env.production`, builds the app, runs migrations, and restarts the configured process manager:

```bash
PROCESS_MANAGER=systemd SYSTEMD_SERVICE=bandos-panha-school npm run deploy:production
```

PM2 remains available as an alternate process manager with:

```bash
PROCESS_MANAGER=pm2 npm run deploy:production
```

GitHub Actions uses the systemd mode for automatic deployments from `main`.
