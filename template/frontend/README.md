# Frontend Notes

Store route maps, design decisions, and UI implementation notes here.

## Baseline structure

- Keep route modules in `apps/web/src/app/pages/`.
- Keep shared layout and dashboard primitives in `apps/web/src/app/components/`.
- Keep routing in `apps/web/src/app/routes.tsx`.
- Keep global design tokens in `apps/web/src/styles/theme.css`.

## Design logic

- Use a dark slate sidebar and a light content canvas as the default split.
- Keep cards white with light borders and soft shadows.
- Reserve blue for primary quantitative emphasis, emerald for healthy states, rose for risk or loss, and amber for warnings or provisional states.
- Prefer page composition that starts with a page header, then summary metrics, then chart or table panels.
- Reuse the shared panel and metric primitives before inventing new surface patterns.
