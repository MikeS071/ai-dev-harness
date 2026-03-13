# API Contracts

## Style

- JSON over HTTP
- versioned under `/v1`
- idempotency for mutating requests
- correlation IDs for tracing
- bearer token auth for protected routes

## Initial endpoint groups

### /v1/health
- GET `/v1/health`

### /v1/resources
- POST `/v1/resources`
- GET `/v1/resources/{resource_id}`
- GET `/v1/resources`
- PATCH `/v1/resources/{resource_id}`
- DELETE `/v1/resources/{resource_id}`

### /v1/admin
- GET `/v1/admin/status`

## Auth scaffolding note

The starter includes development-only bearer token middleware for protected routes. Replace it with your real auth provider before production use.
