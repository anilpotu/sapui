#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "[1/5] Starting Postgres + services with Docker Compose"
docker compose -f "$ROOT_DIR/infra/docker/docker-compose.yml" up -d --build

echo "[2/5] Waiting 6 seconds for database warmup"
sleep 6

echo "[3/5] Installing backend dependencies"
cd "$ROOT_DIR/backend"
npm install

echo "[4/5] Running Prisma migration"
npx prisma migrate deploy

echo "[5/5] Done"
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:4000/healthz"
