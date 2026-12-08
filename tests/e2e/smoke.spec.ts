import { expect, test } from "@playwright/test";

test("renders English and Spanish home pages", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Full Stack Developer",
  );

  await page.goto("/es");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Desarrollador Full Stack",
  );
});

test("theme toggle applies dark class", async ({ page }) => {
  await page.goto("/en");
  await page.setViewportSize({ width: 1280, height: 800 });

  const darkButton = page.getByRole("button", { name: "Dark" });
  await darkButton.click();
  await expect(page.locator("html")).toHaveClass(/dark/);

  const lightButton = page.getByRole("button", { name: "Light" });
  await lightButton.click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("mobile nav opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  await page.locator('[role="dialog"]').evaluate((dialog) => {
    const overlay = dialog.parentElement;
    if (!(overlay instanceof HTMLElement)) {
      throw new Error("Expected mobile menu overlay");
    }
    overlay.click();
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("project detail page loads", async ({ page }) => {
  await page.goto("/en/projects/emma");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Emma");
  await expect(page.getByRole("link", { name: /Try Emma/i })).toBeVisible();
});
