# Test Plan

## Coverage Gate
- minimum `80%` coverage for Go code via `./scripts/check-go-coverage.sh 80`
- minimum `80%` line, function, branch, and statement coverage for web tests via Vitest thresholds
- CI must fail when either coverage gate drops below the threshold

## Unit tests
- core business logic
- parsing and validation
- error handling paths
- auth token issuance and verification
- route and component rendering utilities

## Integration tests
- API handler to auth service flow
- API to storage flow
- eventing and background work
- authorization boundaries
- migration application flow

## Frontend tests
- SvelteKit route smoke tests
- component utility tests
- critical user-flow happy paths
- Playwright smoke test for the default landing page

## Security tests
- invalid input rejection
- forbidden access checks
- expired or invalid token rejection
- secret handling expectations
