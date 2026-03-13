# new-project-starter

A one-command monorepo starter based on the structure, conventions, and documentation posture used in `archonhq`, but stripped of product-specific domain logic.

## What it gives you

- `apps/`, `services/`, `pkg/`, `integrations/`, `docs/`, `deploy/`, `test/`
- copied `.agents` and `.codex` context
- GitHub hygiene: issue templates, PR template, CI, Dependabot, CODEOWNERS
- Dockerized Go backend scaffold
- SvelteKit + `shadcn-svelte`-ready frontend scaffold
- Postgres, NATS, Redis, and MinIO local infrastructure
- architecture, security, observability, API, roadmap, and migration doc templates

## Create a new local project

```bash
./scripts/create-project.sh my-project \
  --display-name "My Project" \
  --module github.com/your-org/my-project \
  --github-owner your-handle
```

## Create and publish to GitHub with `gh`

```bash
./scripts/create-and-publish.sh my-project \
  --display-name "My Project" \
  --module github.com/your-org/my-project \
  --github-owner your-handle \
  --private
```

## Stack assumptions baked into the starter

- Backend: Go
- Frontend: Node.js + SvelteKit
- UI: `shadcn-svelte` compatible structure
- Infra: Docker Compose
- Database: PostgreSQL
- Messaging: NATS
- Cache: Redis
- Object storage: MinIO/S3-compatible

## Notes

- This starter does not ship domain logic.
- It does ship structure, process, and implementation scaffolding.
- Generated projects are initialized as local git repositories on `main`.
