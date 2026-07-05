# Sizzling Bites 🔥

Premium multi-cuisine restaurant platform for **Sizzling Bites** — North Nazimabad, Karachi.
This is a monorepo: a React web app, a Node/Express + PostgreSQL API, and DevOps
configuration (Docker, Kubernetes, CI/CD, Terraform, Ansible, monitoring).

> **Honest status.** The original brief was huge (500+ items, payments, full admin
> suite, and an enterprise DevOps stack). This repo delivers a **real, coherent
> foundation** you can run today, plus **clearly-labelled starting-point scaffolds**
> for the heavy infrastructure. See [Project status](#project-status) for exactly
> what is production-ready vs. what needs your input. Nothing here is a fake stub —
> but the infra pieces are starters meant to be adapted to your servers/cloud.

---

## Architecture

```
                    ┌─────────────────────────────┐
   Browser  ──────► │  frontend (nginx)  :8080/:80 │
                    │  React SPA + /api proxy       │
                    └──────────────┬──────────────┘
                                   │  /api/*
                                   ▼
                    ┌─────────────────────────────┐
                    │  backend (Express)  :4000    │
                    │  REST API + /metrics          │
                    └───────┬───────────────┬──────┘
                            │               │
                     ┌──────▼─────┐   ┌──────▼──────┐
                     │ PostgreSQL │   │    Redis    │
                     │  (Prisma)  │   │ (cache/opt) │
                     └────────────┘   └─────────────┘
```

## Tech stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | React 18, Vite, Tailwind CSS, lucide-react. 8 languages incl. Urdu/Arabic RTL. |
| Backend    | Node 20, Express, Prisma ORM, JWT auth, Zod validation, Helmet, prom-client |
| Database   | PostgreSQL 16 (schema via Prisma) |
| Cache      | Redis 7 (wired in compose; reserved for caching/queues) |
| Web server | nginx (serves the SPA, reverse-proxies `/api`) |
| CI/CD      | GitHub Actions → build/test → build & push images to GHCR |
| Orchestr.  | Docker Compose (single host) and Kubernetes manifests |
| IaC        | Terraform (VM starter), Ansible (provision + deploy) |
| Monitoring | Prometheus, Grafana, Alertmanager, Loki + Promtail, node-exporter |

## Repository layout

```
sizzling-bites/
├── frontend/          React + Vite app (the storefront)
├── backend/           Express API + Prisma schema/seed
├── database/          DB docs + optional init.sql
├── devops/
│   ├── nginx/         Edge reverse-proxy / TLS pattern
│   ├── kubernetes/    K8s manifests (namespace, db, redis, api, web, ingress)
│   ├── terraform/     Single-VM provisioning starter (AWS)
│   ├── ansible/       Install Docker + deploy the stack
│   └── monitoring/    Prometheus/Grafana/Loki/Alertmanager stack
├── .github/workflows/ CI pipeline
├── docker-compose.yml Full local/prod stack
└── Makefile           Convenience commands
```

---

## Quick start (Docker — recommended)

Requires Docker + Docker Compose.

```bash
docker compose up --build
```

- Web app → http://localhost:8080
- API → http://localhost:4000/api/health

On first boot the backend applies the schema (`prisma db push`) and seeds the
menu, reviews, coupons, inventory, and an admin user. Data persists in a volume.

```bash
make up        # same as docker compose up --build -d
make logs      # tail logs
make down      # stop
make seed      # re-run the seed
```

## Local development (without Docker)

You need Node 20 and a PostgreSQL instance.

```bash
# 1) Backend
cd backend
cp .env.example .env          # set DATABASE_URL to your Postgres
npm install
npx prisma generate
npx prisma db push            # create tables
npm run seed                  # load menu + sample data
npm run dev                   # API on :4000

# 2) Frontend (in a second terminal)
cd frontend
npm install
npm run dev                   # app on :5173, proxies /api -> :4000
```

---

## Adding menu photos

Menu items show a photo when their `img` field is set, and fall back to an emoji
otherwise (a missing/broken image never breaks the card). To add photos:

1. Drop image files into `frontend/public/menu/` (there's a short guide there).
2. Set the item's `img` in the `MENU` array in `frontend/src/App.jsx`, e.g.
   `img:'/menu/zinger-burger.jpg'`.

Use your own dish photos or properly-licensed stock (Unsplash / Pexels / Pixabay).
Avoid images from Google image search or other brands' marketing — those are
copyrighted and risky to use on a live commercial site. The database `imageUrl`
field on `MenuItem` mirrors this for API-driven menus.

## API overview

Base path: `/api`

| Method | Endpoint              | Auth        | Description |
|--------|-----------------------|-------------|-------------|
| GET    | `/health`             | –           | Liveness + DB status |
| GET    | `/categories`         | –           | All categories |
| GET    | `/menu`               | –           | Menu items. Filters: `?category=&veg=true&spicy=true&q=` |
| GET    | `/menu/:id`           | –           | One menu item |
| POST   | `/orders`             | – (guest)   | Create order (totals computed server-side) |
| GET    | `/orders/:id`         | –           | Order lookup (tracking) |
| GET    | `/orders`             | staff/admin | List orders |
| POST   | `/reservations`       | –           | Book a table |
| GET    | `/reservations`       | staff/admin | List reservations |
| GET    | `/reviews`            | –           | Approved reviews |
| POST   | `/reviews`            | –           | Submit a review |
| POST   | `/auth/register`      | –           | Register → JWT |
| POST   | `/auth/login`         | –           | Login → JWT |
| GET    | `/auth/me`            | bearer      | Current user |

Metrics for Prometheus are exposed at `/metrics`.

Example:

```bash
curl localhost:4000/api/menu?category=chicken
curl -X POST localhost:4000/api/orders -H 'Content-Type: application/json' \
  -d '{"type":"DELIVERY","customerName":"Ali","phone":"03170000000","items":[{"menuItemId":1,"quantity":2}]}'
```

---

## Inspecting the database

The data lives in PostgreSQL. Once the stack is up (`docker compose up --build`),
here are the ways to look at it:

- **Quickest check (no tools) — via the API:**
  ```bash
  curl localhost:4000/api/health     # -> {"status":"ok","db":"up",...}
  curl localhost:4000/api/menu       # -> the seeded menu as JSON
  ```
- **Visual browser — Prisma Studio** (a web GUI of every table):
  ```bash
  make studio                        # opens http://localhost:5555
  ```
- **SQL shell inside the DB container:**
  ```bash
  make psql
  # then at the prompt:
  \dt                                       -- list tables
  SELECT id, name, price FROM "MenuItem";   -- browse rows
  \q
  ```
- **GUI clients (pgAdmin / DBeaver / TablePlus):** connect to host
  `localhost`, port `5432`, database `sizzling`, user `sizzling`, password `sizzling`.
- **Seeding logs:** `make db-logs` shows the seed output on startup.

Tables: `Category`, `MenuItem`, `User`, `Order`, `OrderItem`, `Reservation`,
`Review`, `Coupon`, `InventoryItem`.

## Monitoring

After the app is up:

```bash
docker compose -f devops/monitoring/docker-compose.monitoring.yml up -d
```

- Grafana → http://localhost:3000 (admin / admin), Prometheus + Loki datasources preloaded
- Prometheus → http://localhost:9090 (scrapes the backend `/metrics`)

> The monitoring stack attaches to the app's Docker network `sizzling-bites_default`.
> If your folder name differs, update the external network name in the monitoring compose.

## Kubernetes

Manifests are in `devops/kubernetes/`. They reference images at
`ghcr.io/sufyanwithcode/sizzling-bites-{backend,frontend}` (pushed by CI on `main`).

```bash
kubectl apply -f devops/kubernetes/
```

Edit `secrets.yaml` first (use a real secret manager in production) and set up an
ingress controller + cert-manager for TLS.

---

## Project status

**Runnable today, real code:**
- ✅ Frontend — full storefront: menu, category browser, cart, delivery/takeaway,
  reservations, reviews, 8 languages, RTL. Builds with Vite.
- ✅ Backend — Express API with the endpoints above, Prisma schema, idempotent seed,
  JWT auth with roles, server-side order pricing, Prometheus metrics.
- ✅ PostgreSQL schema + seed.
- ✅ `docker compose up` brings up web + API + DB + Redis end-to-end.
- ✅ GitHub Actions CI (build/test both apps, build & push images).

**Starting-point scaffolds — real config, adapt to your infra:**
- 🟡 Kubernetes manifests (single-replica DB, no autoscaling/HA yet).
- 🟡 Terraform (one VM; no ASG/RDS/load balancer/managed DNS yet).
- 🟡 Ansible (installs Docker + deploys compose).
- 🟡 Monitoring stack (works locally; dashboards/alert routing need tailoring).
- 🟡 nginx edge/TLS config (Let's Encrypt lines commented until you have a domain).

**Not built yet (roadmap):**
- ⬜ Payment gateway integration and real order tracking UI.
- ⬜ Admin dashboard UI (inventory, sales reports, analytics screens).
- ⬜ Scaling the catalogue to 500+ items across all 21 categories.
- ⬜ Extra pages: about, blog, FAQ, careers, franchise, gallery, catering, live chat.
- ⬜ HA database (replication/failover), blue-green/canary rollouts, DR/backups automation.
- ⬜ Professional review of the 8-language translations.

---

## Push to GitHub

Create an empty repo named `sizzling-bites` under
[github.com/sufyanwithcode](https://github.com/sufyanwithcode) (no README/license,
so history stays clean), then from this folder:

```bash
git init
git add .
git commit -m "Sizzling Bites: frontend + backend + database + devops"
git branch -M main
git remote add origin https://github.com/sufyanwithcode/sizzling-bites.git
git push -u origin main
```

If the push asks for a password, use a **Personal Access Token** (GitHub →
Settings → Developer settings → Tokens), not your account password. Or use SSH:
`git remote add origin git@github.com:sufyanwithcode/sizzling-bites.git`.

---

## Restaurant details

- **Sizzling Bites** — Block H, North Nazimabad, Karachi, Pakistan
- Phone: +92 317 8939754 · Email: info@sizzlingbites.pk
- Open daily · 11am – 2am

## License

MIT — see [LICENSE](LICENSE).
