# Migration Plan

## Tooling
- versioned SQL migrations live in `migrations/`
- `./scripts/migrate.sh` wraps the `migrate` CLI
- `make migrate-up`, `make migrate-down`, and `make migrate-create NAME=...` provide the default workflow

## Workflow
1. design the schema change in `docs/DB_SCHEMA_DRAFT.md`
2. add a numbered migration pair in `migrations/`
3. apply locally with `make migrate-up`
4. add or update integration tests that prove the new schema is actually usable
5. update `docs/openapi/openapi.yaml` and `docs/API_CONTRACTS.md` when contracts change

## Rules
- never change an applied migration in place
- always create a new migration for schema evolution
- keep destructive data changes explicit and reversible where possible
- document rollout and rollback assumptions for risky changes
