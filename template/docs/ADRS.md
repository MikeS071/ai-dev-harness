# ADRs

## ADR-001 Dependency boundaries
Keep service boundaries explicit and prevent package-layer violations.

## ADR-002 Security-first defaults
Assume private data, validate inputs, and avoid unsafe execution defaults.

## ADR-003 Documentation stays close to implementation
Architecture, API, and roadmap docs must be updated as the code evolves.

## ADR-004 Docker-first local backend
Use Docker Compose for local infrastructure and a Go API service with direct local run support.

## ADR-005 React operator dashboard frontend
Use React with React Router data mode and Tailwind CSS v4 as the frontend application layer, keeping a shared dashboard shell with a dark slate sidebar, light content canvas, and restrained accent palette.
