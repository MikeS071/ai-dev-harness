# Web App

This app is scaffolded as a React + Vite + Tailwind CSS v4 operator dashboard.

Structure:

- `src/app/pages/` holds route modules.
- `src/app/components/` holds shared layout and dashboard primitives.
- `src/app/routes.tsx` defines the data router with `createBrowserRouter`.
- `src/app/components/Layout.tsx` owns the sidebar shell and top bar.
- `src/styles/` holds the Tailwind source file and the shared theme tokens.

Design baseline:

- dark slate sidebar
- `bg-slate-50` main work surface
- white cards with light borders and restrained shadows
- accent palette limited to blue, emerald, rose, and amber

Next steps after bootstrap:

1. Run `pnpm --dir apps/web check`.
2. Add product-specific data and flows inside the existing page shells.
3. Keep new routes and components aligned with the shared dashboard primitives.
