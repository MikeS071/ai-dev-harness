# __PROJECT_NAME__

A production-minded monorepo starter for multi-app, multi-service products with a React operator dashboard on the frontend, Go on the backend, Docker for local infrastructure, and disciplined docs from day one.

## Stack

- Frontend: React + Vite + Tailwind CSS v4
- Routing: React Router data mode with `createBrowserRouter`
- Charts and icons: Recharts + Lucide React
- Backend: Go HTTP API
- Infra: Docker Compose
- Database: PostgreSQL
- Messaging: NATS
- Cache: Redis
- Object storage: MinIO / S3-compatible
- API contracts: OpenAPI 3.1 scaffold in `docs/openapi/openapi.yaml`
- Redocly linting and generated static API docs in `docs/openapi/index.html`

## Quick Start

```bash
cp .env.example .env
./scripts/bootstrap.sh
make up
make web-dev
```

Run the API locally instead of Docker when needed:

```bash
make api-run
```

Health check:

```bash
curl http://localhost:8080/health
```

Bootstrap login scaffold:

```bash
curl -X POST http://localhost:8080/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"change-me-now"}'
```

Generate a bcrypt hash for a new bootstrap password:

```bash
make auth-hash PASSWORD='replace-me'
```

Production auth assumption:
- treat the bootstrap login as a local starter only
- plan to replace it with Google OAuth or Clerk before production launch

Migration tooling:

```bash
make migrate-up
make migrate-create NAME=add-project-table
```

Coverage gates:

```bash
make coverage
```

## Frontend Notes

This starter is pre-shaped around a reusable operator dashboard shell.

Key references:
- React Router docs: https://reactrouter.com/
- Tailwind CSS docs: https://tailwindcss.com/docs
- Recharts docs: https://recharts.org/
- Lucide docs: https://lucide.dev/

## Included Documentation

- `PROJECT_OVERVIEW.md`
- `SPEC.md`
- `docs/API_CONTRACTS.md`
- `docs/openapi/openapi.yaml`
- `docs/openapi/index.html`
- `docs/DB_SCHEMA_DRAFT.md`
- `docs/MIGRATION_PLAN.md`
- `docs/SECURITY_MODEL.md`
- `docs/OBSERVABILITY_SPEC.md`
- `docs/DELIVERY_ROADMAP_CHECKLIST.md`
- `docs/BRANCH_PROTECTION.md`
- `docs/templates/*`

## Developer Ergonomics

- `.githooks/pre-commit` for quick local checks
- `scripts/install-hooks.sh` to activate hooks
- `scripts/configure-github-repo.sh` to set labels, secrets, and branch protection
- `scripts/check-openapi.sh` to lint the OpenAPI contract and verify generated docs
- `.prettierrc.json` and `.prettierignore` for frontend/docs formatting
- `scripts/check-go-coverage.sh` and Vitest thresholds enforce `80%` coverage
- a real first SQL migration in `migrations/001_initial_schema.up.sql`
