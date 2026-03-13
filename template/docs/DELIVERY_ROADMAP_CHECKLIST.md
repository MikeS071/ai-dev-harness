# Delivery Roadmap Checklist

Use this checklist as the execution spine for the first production release. Every milestone should close with code, docs, and tests aligned.

## M0 Repo Activation
- [ ] Confirm `README.md`, `PROJECT_OVERVIEW.md`, and `SPEC.md` describe the actual product direction.
- [ ] Update `CODEX_INITIAL_PROMPT.md` with the current repo URL and local path.
- [ ] Run `./scripts/bootstrap.sh` and `make docker-config` on a clean machine.
- [ ] Configure GitHub labels, secrets, and branch protection with `./scripts/configure-github-repo.sh <owner/repo>`.

## M1 Foundation
- [ ] Finalize monorepo boundaries in `MONOREPO_STRUCTURE.md`.
- [ ] Replace placeholder domain docs with your actual bounded contexts.
- [ ] Confirm `.env.example` and runtime config align.
- [ ] Apply the first migration with `make migrate-up`.

## M2 Auth And Data
- [ ] Replace bootstrap admin auth with your real identity model.
- [ ] Expand `docs/openapi/openapi.yaml` beyond scaffold endpoints.
- [ ] Replace starter tables in `migrations/` with product-specific schema.
- [ ] Add authorization tests for every privileged route.

## M3 API And UI Delivery
- [ ] Implement the first real `/v1/resources` workflow end to end.
- [ ] Add SvelteKit route tests for primary product flows.
- [ ] Ensure API contracts and UI states stay in sync.
- [ ] Publish example curl requests or client snippets in docs.

## M4 Infrastructure And Operations
- [ ] Add deployment manifests under `deploy/`.
- [ ] Wire logs, metrics, and tracing.
- [ ] Document backup, restore, and rollback procedures.
- [ ] Confirm secrets are injected by the deployment platform, not committed.

## M5 Release Readiness
- [ ] CI enforces at least `80%` Go and web coverage.
- [ ] Security review completed for auth, input validation, and secrets handling.
- [ ] OpenAPI, schema, and migration docs reflect the shipping system.
- [ ] Branch protection required checks match the current workflow names.
- [ ] First release checklist and rollback owner are recorded.
