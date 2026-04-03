# AI Dev Harness

A stack-agnostic AI-assisted development environment for new projects. Drop this harness into any repository to give every subsequent project a consistent, professional AI dev workflow.

## What You Get

| Layer | Contents |
|---|---|
| **AI Profiles** | `.agents/profiles/` — architect, code-agent, reviewer, security-reviewer, tdd-guide, and more |
| **AI Skills** | `.agents/skills/` — api-design, backend-patterns, deployment, e2e-testing, frontend-patterns, golang-patterns, postgres-patterns, python-patterns, security-review, tdd-workflow, and more |
| **Coding Rules** | `.codex/rules/` — TypeScript, Go, Python standards plus security, performance, testing, and common patterns |
| **Lifecycle Policy** | `.agents/lifecycle-policy.toml` — how agents manage sessions, context, and handoffs |
| **CI Pipeline** | `.github/workflows/ci.yml` — lint, format, coverage gates, and build checks |
| **Git Hooks** | `.githooks/pre-commit` — pre-commit validation for format and lint |
| **GitHub Setup** | `.github/ISSUE_TEMPLATES/`, `dependabot.yml`, `CODEOWNERS`, PR template |
| **Doc Templates** | `docs/templates/` — ADR, milestone, service-spec, review-gate, api-endpoint |
| **Scripts** | `scripts/` — bootstrap, GitHub repo configuration |
| **Governance** | `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `LICENSE` |

## Apply Harness To A New Project

```bash
# Option 1: Copy harness files into an existing project
./scripts/apply-harness.sh /path/to/new-project

# Option 2: Use as a GitHub template
gh repo create your-org/new-project --template MikeS071/ai-dev-harness --clone
```

After applying, review and customize:
- `README.md` — replace with project description
- `AGENTS.md` — adapt agent guidelines to your domain
- `CODEX_INITIAL_PROMPT.md` — set project-specific rules and conventions
- `.github/workflows/ci.yml` — add stack-specific build steps
- `Makefile` — define project build commands

## Conventions This Harness Enforces

- **80% minimum coverage** for all test suites
- **Clean import boundaries** — shared code in `pkg/` or `integrations/`, never imported sideways across `apps/` or `services/`
- **Docs alongside code** — API contracts, schema docs, and migration plans stay current in the same change as implementation
- **No placeholder stubs** in production paths — remove or replace scaffold code before merging
- **ADR for architecture decisions** — use `docs/templates/adr-template.md` for non-trivial choices
- **Conventional commits** — `feat:`, `fix:`, `chore:`, etc. for automatic changelog and release versioning

## Semantic Releases

This harness uses [Release Please](https://github.com/googleapis/release-please) on `main`. Merging conventional commits (`feat:`, `fix:`, `chore:`) automatically bumps the version and generates a `CHANGELOG.md` entry. Do not edit `CHANGELOG.md` manually.

## Repo

https://github.com/MikeS071/ai-dev-harness
