# API Contracts

## Style

- JSON over HTTP
- versioned under `/v1`
- response envelopes use `data` on success and `error` on failure
- correlation IDs should be propagated through handlers and async jobs
- bearer token auth for protected routes
- OpenAPI source of truth lives at `docs/openapi/openapi.yaml`

## Initial endpoint groups

### /v1/health
- GET `/v1/health`

### /v1/auth
- POST `/v1/auth/login`
- GET `/v1/auth/me`

### /v1/resources
- POST `/v1/resources`
- GET `/v1/resources/{resource_id}`
- GET `/v1/resources`
- PATCH `/v1/resources/{resource_id}`
- DELETE `/v1/resources/{resource_id}`

### /v1/admin
- GET `/v1/admin/status`

## Authentication scaffold

The starter ships with a bootstrap admin login flow so a new repository can start immediately:
- password verification uses bcrypt
- access tokens are HMAC-signed bearer tokens with expiry
- `/v1/auth/login` issues the token
- `/v1/auth/me` and `/v1/admin/status` demonstrate protected routes

Replace the bootstrap admin credentials with Google OAuth or Clerk before production launch. If you keep a local auth service, document the callback, token exchange, and session model in OpenAPI.
