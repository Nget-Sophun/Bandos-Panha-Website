#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/bandos-panha-school}"
ENV_FILE="${ENV_FILE:-$APP_DIR/.env.production}"
DUMP_FILE="${1:-}"
RESTORE_CLEAN="${RESTORE_CLEAN:-0}"

if [ -z "$DUMP_FILE" ]; then
  echo "Usage: RESTORE_CONFIRM=bandos-panha-school $0 /path/to/backup.dump" >&2
  exit 1
fi

if [ "${RESTORE_CONFIRM:-}" != "bandos-panha-school" ]; then
  echo "Set RESTORE_CONFIRM=bandos-panha-school to restore into the configured database." >&2
  exit 1
fi

if [ ! -f "$DUMP_FILE" ]; then
  echo "Backup file not found: $DUMP_FILE" >&2
  exit 1
fi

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

restore_args=(--no-owner --no-privileges --dbname="$TARGET_DATABASE_URL")

if [ "$RESTORE_CLEAN" = "1" ]; then
  restore_args=(--clean --if-exists "${restore_args[@]}")
fi

pg_restore "${restore_args[@]}" "$DUMP_FILE"
