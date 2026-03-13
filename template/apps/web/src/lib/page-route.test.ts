import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import Page from "../routes/+page.svelte";

describe("Landing page", () => {
  it("shows setup commands and docs scaffold", () => {
    render(Page);

    expect(screen.getByText("Immediate setup path")).toBeInTheDocument();
    expect(screen.getByText("./scripts/bootstrap.sh")).toBeInTheDocument();
    expect(screen.getByText("docs/API_CONTRACTS.md")).toBeInTheDocument();
    expect(screen.getByText("docs/DELIVERY_ROADMAP_CHECKLIST.md")).toBeInTheDocument();
  });
});
