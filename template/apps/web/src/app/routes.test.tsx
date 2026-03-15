import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { appRoutes } from "./routes";

const routeExpectations = [
  { path: "/", heading: "Operator Dashboard" },
  { path: "/market", heading: "Live Market" },
  { path: "/strategies", heading: "Strategies" },
  { path: "/performance", heading: "Performance" },
  { path: "/execution", heading: "Execution" },
  { path: "/portfolio", heading: "Portfolio" },
  { path: "/health", heading: "System Health" },
  { path: "/research", heading: "Research Lab" }
];

describe("dashboard routes", () => {
  it.each(routeExpectations)("renders $path", ({ path, heading }) => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: [path]
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getAllByText("__PROJECT_NAME__").length).toBeGreaterThan(0);
  });
});
