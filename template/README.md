# __PROJECT_NAME__

A production-minded monorepo starter for multi-app, multi-service products with SvelteKit on the frontend, Go on the backend, Docker for local infrastructure, and disciplined docs from day one.

## Stack

- Frontend: SvelteKit + `shadcn-svelte`-ready structure
- Backend: Go HTTP API
- Infra: Docker Compose
- Database: PostgreSQL
- Messaging: NATS
- Cache: Redis
- Object storage: MinIO / S3-compatible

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

Protected dev route scaffold:

```bash
curl -H "Authorization: Bearer dev-admin-token" http://localhost:8080/v1/admin/status
```

## Frontend Notes

This starter is pre-shaped for `shadcn-svelte` manual installation and agent-friendly implementation.

Key references:
- Manual install: https://www.shadcn-svelte.com/docs/installation/manual
- SvelteKit install: https://www.shadcn-svelte.com/docs/installation/sveltekit
- LLM context index: https://www.shadcn-svelte.com/llms.txt

## Included Documentation

- `PROJECT_OVERVIEW.md`
- `SPEC.md`
- `docs/API_CONTRACTS.md`
- `docs/DB_SCHEMA_DRAFT.md`
- `docs/SECURITY_MODEL.md`
- `docs/OBSERVABILITY_SPEC.md`
- `docs/DELIVERY_ROADMAP_CHECKLIST.md`
- `docs/BRANCH_PROTECTION.md`
- `docs/templates/*`

## Developer Ergonomics

- `.githooks/pre-commit` for quick local checks
- `scripts/install-hooks.sh` to activate hooks
- `.prettierrc.json` and `.prettierignore` for frontend/docs formatting
- a real first SQL migration in `migrations/001_initial_schema.up.sql`
