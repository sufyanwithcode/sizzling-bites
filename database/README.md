# Database

PostgreSQL is the primary datastore. The schema is defined in
`../backend/prisma/schema.prisma` and is the single source of truth.

## How the schema is created
- **Local / Docker:** the backend container runs `prisma db push` on start
  (see `backend/docker-entrypoint.sh`), which creates all tables from the
  Prisma schema, then runs the seed.
- **Production:** prefer real migrations — generate them with
  `npx prisma migrate dev --name init` (committed under
  `backend/prisma/migrations/`) and apply with `npx prisma migrate deploy`.

## Seed data
`backend/prisma/seed.js` loads the 11 categories and 55 menu items
(shared with the frontend via `backend/prisma/menu-data.mjs`), plus sample
reviews, coupons, inventory rows, and an admin user
(`admin@sizzlingbites.pk` / `admin123` — change this).

## init.sql
`init.sql` is optional. Postgres runs any `.sql` files placed in
`/docker-entrypoint-initdb.d/` on first boot. Use it for things Prisma does
not manage — extensions, roles, or an analytics/read-only user.
