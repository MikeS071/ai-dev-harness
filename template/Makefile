.PHONY: help bootstrap up down api-run web-dev test lint repo-tree check-boundaries docker-config

help:
	@echo "Targets:"
	@echo "  make bootstrap         # install frontend dependencies"
	@echo "  make up                # start local infra and api container"
	@echo "  make down              # stop local stack"
	@echo "  make api-run           # run api locally"
	@echo "  make web-dev           # run web app locally"
	@echo "  make test              # run Go + web tests"
	@echo "  make lint              # run web checks + boundary checks"
	@echo "  make docker-config     # validate docker compose"
	@echo "  make repo-tree         # print top-level tree"

bootstrap:
	./scripts/bootstrap.sh

up:
	docker compose up -d --build

down:
	docker compose down

api-run:
	go run ./apps/api/cmd/server

web-dev:
	pnpm --dir apps/web dev

test:
	go test ./...
	pnpm --dir apps/web test

lint:
	pnpm --dir apps/web check
	./scripts/check-import-boundaries.sh

docker-config:
	docker compose config >/dev/null

repo-tree:
	find . -maxdepth 2 -type d | sort

check-boundaries:
	./scripts/check-import-boundaries.sh
