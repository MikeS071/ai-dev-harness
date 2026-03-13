.PHONY: help bootstrap up down api-run web-dev test lint repo-tree check-boundaries docker-config migrate-up migrate-down migrate-create coverage coverage-go coverage-web auth-hash openapi-lint openapi-docs openapi-check

help:
	@echo "Targets:"
	@echo "  make bootstrap         # install frontend dependencies and hooks"
	@echo "  make up                # start local infra and api container"
	@echo "  make down              # stop local stack"
	@echo "  make api-run           # run api locally"
	@echo "  make web-dev           # run web app locally"
	@echo "  make test              # run Go + web tests"
	@echo "  make coverage          # enforce 80%+ Go and web coverage"
	@echo "  make openapi-lint      # lint the OpenAPI contract"
	@echo "  make openapi-docs      # regenerate static API docs"
	@echo "  make openapi-check     # verify the generated API docs are current"
	@echo "  make migrate-up        # apply SQL migrations via migrate CLI"
	@echo "  make migrate-down      # roll back one migration via migrate CLI"
	@echo "  make migrate-create    # create a numbered migration, NAME=<name>"
	@echo "  make auth-hash         # hash PASSWORD=<value> for bootstrap auth"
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

coverage: coverage-go coverage-web

coverage-go:
	./scripts/check-go-coverage.sh 80

coverage-web:
	pnpm --dir apps/web test:coverage

openapi-lint:
	pnpm run openapi:lint

openapi-docs:
	pnpm run openapi:docs

openapi-check:
	pnpm run openapi:check

lint:
	pnpm --dir apps/web check
	./scripts/check-import-boundaries.sh

docker-config:
	docker compose config >/dev/null

repo-tree:
	find . -maxdepth 2 -type d | sort

check-boundaries:
	./scripts/check-import-boundaries.sh

migrate-up:
	./scripts/migrate.sh up

migrate-down:
	./scripts/migrate.sh down

migrate-create:
	@test -n "$(NAME)" || (echo "Provide NAME=<migration-name>" >&2; exit 1)
	./scripts/migrate.sh create $(NAME)

auth-hash:
	@test -n "$(PASSWORD)" || (echo "Provide PASSWORD=<plaintext>" >&2; exit 1)
	./scripts/hash-password.sh "$(PASSWORD)"
