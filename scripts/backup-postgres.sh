#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/bandos-panha-school}"
ENV_FILE="${ENV_FILE:-$APP_DIR/.env.production}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/bandos-panha-school/postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
fi

TARGET_DATABASE_URL="${DIRECT_DATABASE_URL:-${DATABASE_URL:-}}"

if [ -z "$TARGET_DATABASE_URL" ]; then
  echo "DIRECT_DATABASE_URL or DATABASE_URL is required. Set it in $ENV_FILE or export it before running." >&2
  exit 1
fi

timestamp="$(date -u +%Y%m%dT%H%M%SZ)"
backup_file="$BACKUP_DIR/bandos-panha-school-$timestamp.dump"

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

pg_dump \
  --format=custom \
  --no-owner \
  --no-privileges \
  --dbname="$TARGET_DATABASE_URL" \
  --file="$backup_file"

chmod 600 "$backup_file"

find "$BACKUP_DIR" -type f -name 'bandos-panha-school-*.dump' -mtime +"$RETENTION_DAYS" -delete

echo "$backup_file"
