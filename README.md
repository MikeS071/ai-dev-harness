# new-project-starter

A production-ready monorepo starter generator based on the ArchonHQ project shape, but generalized for new products.

## Included Stack

- React + Vite frontend scaffold
- Tailwind CSS v4 operator dashboard shell
- React Router data-mode routing with `createBrowserRouter`
- Recharts and Lucide React for dashboard visuals
- Go backend scaffold
- Docker Compose local stack with Postgres
- OpenAPI 3.1 starter contract
- Redocly linting and generated static API docs
- migration tooling wrappers
- GitHub repo bootstrap automation
- semantic version release workflow for the starter itself
- `.agents` and `.codex` guidance copied into generated projects

## Create A Local Project

```bash
./scripts/create-project.sh my-project \
  --display-name "My Project" \
  --module github.com/your-org/my-project \
  --github-owner your-handle
```

## Create, Publish, And Configure A GitHub Repo

```bash
BOOTSTRAP_SECRET_OPENAI_API_KEY=your-key \
./scripts/create-and-publish.sh my-project \
  --display-name "My Project" \
  --module github.com/your-org/my-project \
  --github-owner your-handle \
  --public
```

That flow now:
- generates the repo locally
- commits the scaffold
- creates the GitHub repo
- pushes `main`
- configures labels
- uploads any `BOOTSTRAP_SECRET_*` values as repo secrets
- applies branch protection against `build-and-check`

## What The Generated Repo Includes

- monorepo structure for apps, services, packages, integrations, docs, deploy assets, and migrations
- React + Tailwind v4 dashboard frontend with a dark slate sidebar and light work surface
- Go API with bootstrap login, signed bearer tokens, and protected routes
- docs and prompts that assume production auth will move to Google OAuth or Clerk
- migration helpers and an initial SQL schema
- OpenAPI scaffold and roadmap docs
- Redocly-powered OpenAPI lint and generated docs checks
- CI enforcing `80%` coverage for Go and frontend tests
- `.agents`, `.codex`, `.github`, and repo hygiene files

## Template Repo

The starter itself is published as a GitHub template repository:
- https://github.com/MikeS071/new-project-starter

## Starter Releases

The starter repo uses Release Please on `main` to cut semantic version release PRs and tags.
Use conventional commits such as `feat: ...`, `fix: ...`, and `chore: ...` so version bumps are computed correctly.
