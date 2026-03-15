# CODEX_INITIAL_PROMPT.md

Build this project named **__PROJECT_SLUG__** with GitHub repo at `https://github.com/__GITHUB_OWNER__/__PROJECT_SLUG__.git`. The local directory at `~/projects/__PROJECT_SLUG__` is the working copy.

Use this repository as a disciplined monorepo. Keep implementation and documentation aligned.

## Source Of Truth

Treat these files as the operating kit for the project:
- `README.md`
- `PROJECT_OVERVIEW.md`
- `SPEC.md`
- `MONOREPO_STRUCTURE.md`
- `docs/API_CONTRACTS.md`
- `docs/openapi/openapi.yaml`
- `docs/DB_SCHEMA_DRAFT.md`
- `docs/MIGRATION_PLAN.md`
- `docs/EVENT_CATALOG.md`
- `docs/NATS_SUBJECT_MAP.md`
- `docs/POLICY_SCHEMA.md`
- `docs/TEST_PLAN.md`
- `docs/ERROR_MODEL.md`
- `docs/OBSERVABILITY_SPEC.md`
- `docs/SECURITY_MODEL.md`
- `docs/SEQUENCE_DIAGRAMS.md`
- `docs/UI_WIREFRAMES.md`
- `docs/DELIVERY_ROADMAP_CHECKLIST.md`
- `docs/go_interfaces/interfaces.go`
- `docs/schemas/*`

## Repository Structure

The repo is organized for growth from day one:
- `apps/web` is the React frontend and default operator shell
- `apps/api` is the Go HTTP API and auth/resource starter surface
- `apps/admin-cli` is for operator or internal command tools
- `services/` is reserved for separately deployable services
- `pkg/` holds shared Go packages that stay below app and service layers
- `integrations/` is for external platform adapters
- `migrations/` holds versioned SQL migrations
- `deploy/` contains environment deployment assets
- `docs/` contains specs, contracts, and operational guidance
- `scripts/` contains bootstrap, migration, coverage, and repository automation helpers
- `.agents/` and `.codex/` contain local agent and coding guidance

## Working Rules

1. Keep boundaries clean. Shared code belongs in `pkg/`, not by importing sideways across apps or services.
2. Keep the OpenAPI spec current when handlers change.
3. Keep migrations and schema docs current when persistence changes.
4. Maintain at least `80%` coverage for Go and frontend test suites.
5. Prefer the existing React Router + Tailwind dashboard conventions for frontend work.
6. Use PostgreSQL as the durable source of truth.
7. Replace starter auth scaffolding with Google OAuth or Clerk before calling the system production-ready.
8. Do not leave placeholder routes or docs once real product behavior exists.

## Default Build Commands

Use these commands as the normal local loop:
- `./scripts/bootstrap.sh`
- `make api-run`
- `make web-dev`
- `make test`
- `make coverage`
- `make migrate-up`

## Phased Delivery

### M0 Repo activation
Confirm docs, CI, GitHub settings, and local bootstrap all work.

### M1 Foundation
Lock repo structure, config, migration tooling, auth scaffold, and base docs.

### M2 Product core
Implement the first real domain workflow and replace resource placeholders.

### M3 Quality and operations
Tighten coverage, observability, deployment, security, and release readiness.

## First Output

When starting from this repo, generate or confirm:
- top-level repo tree
- environment and config assumptions
- migration plan
- API contract summary
- milestone TODO map tied to `docs/DELIVERY_ROADMAP_CHECKLIST.md`

Then implement milestone work with tests and doc updates in the same change.
