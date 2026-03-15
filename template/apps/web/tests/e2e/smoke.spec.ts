import { expect, test } from "@playwright/test";

test("homepage renders starter content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /operator dashboard/i })).toBeVisible();
  await expect(page.getByText("React Router data mode")).toBeVisible();
});
