# Security Model

## Goals
- protect secrets and credentials
- validate all external inputs
- protect authorization boundaries
- ensure auditability for privileged actions

## Baseline controls
- TLS everywhere in production
- parameterized queries only
- encrypted secrets
- least-privilege credentials
- audit logs for privileged actions
- object storage scoped by environment or tenant where relevant

## Auth scaffolding
- the starter ships a development-only bearer token middleware for `/v1/admin/status`
- the token comes from `AUTH_DEV_TOKEN`
- replace this with real auth before production use
