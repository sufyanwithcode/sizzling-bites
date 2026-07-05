#!/bin/sh
set -e
echo "-> Applying database schema (prisma db push)..."
n=0
until npx prisma db push --skip-generate; do
  n=$((n+1))
  if [ "$n" -ge 20 ]; then echo "Database not reachable after 20 attempts. Exiting."; exit 1; fi
  echo "   database not ready, retry $n/20 in 3s..."
  sleep 3
done
echo "-> Seeding (idempotent)..."
node prisma/seed.js || echo "   seed step reported an issue (continuing)."
echo "-> Starting API..."
exec node src/index.js
