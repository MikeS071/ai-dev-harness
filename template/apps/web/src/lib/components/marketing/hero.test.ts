import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import Hero from "./hero.svelte";

describe("Hero", () => {
  it("renders the hero headline and key stack badges", () => {
    render(Hero);

    expect(screen.getByRole("heading", { name: /starts with structure, not cleanup/i })).toBeInTheDocument();
    expect(screen.getByText("SvelteKit + shadcn-svelte")).toBeInTheDocument();
    expect(screen.getByText("Go API")).toBeInTheDocument();
    expect(screen.getByText("Docker + Postgres")).toBeInTheDocument();
  });

  it("renders all starter pillars", () => {
    render(Hero);

    expect(screen.getByText("Structured start")).toBeInTheDocument();
    expect(screen.getByText("Security posture")).toBeInTheDocument();
    expect(screen.getByText("Fast iteration")).toBeInTheDocument();
    expect(screen.getByText("Component ready")).toBeInTheDocument();
  });
});
