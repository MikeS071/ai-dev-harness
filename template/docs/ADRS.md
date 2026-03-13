# ADRs

## ADR-001 Dependency boundaries
Keep service boundaries explicit and prevent package-layer violations.

## ADR-002 Security-first defaults
Assume private data, validate inputs, and avoid unsafe execution defaults.

## ADR-003 Documentation stays close to implementation
Architecture, API, and roadmap docs must be updated as the code evolves.

## ADR-004 Docker-first local backend
Use Docker Compose for local infrastructure and a Go API service with direct local run support.

## ADR-005 SvelteKit + shadcn-svelte frontend
Use SvelteKit as the frontend application layer and maintain `shadcn-svelte`-compatible structure for UI composition.
