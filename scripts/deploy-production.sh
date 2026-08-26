#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/bandos-panha-school}"
APP_NAME="${APP_NAME:-bandos-panha-school}"
ENV_FILE="${ENV_FILE:-$APP_DIR/.env.production}"
PROCESS_MANAGER="${PROCESS_MANAGER:-systemd}"
SYSTEMD_SERVICE="${SYSTEMD_SERVICE:-bandos-panha-school}"
RUN_SEED="${RUN_SEED:-0}"

cd "$APP_DIR"

if [ ! -f "$ENV_FILE" ]; then
  echo "Missing production environment file: $ENV_FILE" >&2
  exit 1
fi

set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a

mkdir -p "${APP_LOG_DIR:-$APP_DIR/logs}"

echo "Installing dependencies, including build-time dev dependencies..."
npm ci --include=dev

echo "Validating Prisma schema..."
npm run db:validate

echo "Applying database migrations..."
npm run db:migrate:deploy

echo "Building Next.js production bundle..."
npm run build

if [ "$RUN_SEED" = "1" ]; then
  echo "Running database seed because RUN_SEED=1..."
  npm run db:seed
fi

case "$PROCESS_MANAGER" in
  systemd)
    echo "Restarting systemd service: $SYSTEMD_SERVICE"
    sudo systemctl restart "$SYSTEMD_SERVICE"
    sudo systemctl --no-pager --full status "$SYSTEMD_SERVICE"
    ;;
  pm2)
    echo "Starting or reloading PM2 app: $APP_NAME"
    pm2 startOrReload ecosystem.config.cjs --env production --update-env
    pm2 save
    pm2 status "$APP_NAME"
    ;;
  none)
    echo "Skipping process restart because PROCESS_MANAGER=none."
    ;;
  *)
    echo "Unsupported PROCESS_MANAGER: $PROCESS_MANAGER" >&2
    exit 1
    ;;
esac
