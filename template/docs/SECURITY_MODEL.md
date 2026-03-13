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

## Auth scaffold
- bootstrap login exists only so a fresh repo can start and be tested immediately
- password verification uses bcrypt hashes
- bearer access tokens are signed and time-bound
- protected routes must flow through auth middleware and role checks
- replace bootstrap credentials with Google OAuth or Clerk before production launch

## Required follow-up work
- move bootstrap admin credentials out of local defaults before deployment
- finalize whether production identity lives in Clerk or a Google OAuth-backed local session layer
- add refresh, revocation, and rotation flows if the product requires long-lived sessions
- document authorization rules per route in `docs/API_CONTRACTS.md` and OpenAPI
