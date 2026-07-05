.PHONY: up down build logs seed studio psql db-logs fe-dev be-dev monitoring k8s-apply k8s-delete

up:            ## Build and start the full stack
	docker compose up --build -d

down:          ## Stop the stack
	docker compose down

build:         ## Build images without starting
	docker compose build

logs:          ## Tail logs for all services
	docker compose logs -f

seed:          ## Re-run the database seed inside the backend container
	docker compose exec backend node prisma/seed.js

studio:        ## Open Prisma Studio — a visual DB browser at http://localhost:5555
	cd backend && npm install && DATABASE_URL="postgresql://sizzling:sizzling@localhost:5432/sizzling?schema=public" npx prisma studio

psql:          ## Open a psql SQL shell inside the database container
	docker compose exec db psql -U sizzling -d sizzling

db-logs:       ## Show backend logs (includes the seeding output)
	docker compose logs -f backend

fe-dev:        ## Run the frontend dev server locally
	cd frontend && npm install && npm run dev

be-dev:        ## Run the backend dev server locally
	cd backend && npm install && npm run dev

monitoring:    ## Start Prometheus/Grafana/Loki (after `make up`)
	docker compose -f devops/monitoring/docker-compose.monitoring.yml up -d

k8s-apply:     ## Apply all Kubernetes manifests
	kubectl apply -f devops/kubernetes/

k8s-delete:    ## Remove the Kubernetes namespace
	kubectl delete -f devops/kubernetes/namespace.yaml
