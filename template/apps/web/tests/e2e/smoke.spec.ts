import { expect, test } from "@playwright/test";

test("homepage renders starter content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /starts with structure/i })).toBeVisible();
});
