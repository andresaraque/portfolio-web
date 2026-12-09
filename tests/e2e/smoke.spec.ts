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
  await page.evaluate(() => window.scrollTo(0, 200));

  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const dialogBox = await dialog.boundingBox();
  if (!dialogBox) {
    throw new Error("Expected mobile menu dialog bounds");
  }

  await page.mouse.click(dialogBox.x + dialogBox.width / 2, dialogBox.y + 24);
  await expect(dialog).toBeVisible();

  await page.mouse.click(
    dialogBox.x + dialogBox.width / 2,
    dialogBox.y + dialogBox.height + 24,
  );
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("project detail page loads", async ({ page }) => {
  await page.goto("/en/projects/emma");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Emma");
  await expect(
    page.getByRole("link", { name: /Try Emma/i }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.getByText("2 of 5")).toBeVisible();
});
