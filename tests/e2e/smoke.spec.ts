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

test("loan case study page loads", async ({ page }) => {
  await page.goto("/en/projects/loan");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "personal loan",
  );
  await expect(
    page.getByRole("heading", { name: "The challenge" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Visit Website/i }).first(),
  ).toBeVisible();
});

test("otp gallery and visit link load", async ({ page }) => {
  await page.goto("/en/projects/otp");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "One-time passwords",
  );
  await expect(
    page.getByText("You must pass the first screen to see the OTP authentication."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Visit Website/i }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.getByText("2 of 2")).toBeVisible();
});

test("rates case study page loads without a visit link", async ({ page }) => {
  await page.goto("/en/projects/rates");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "interest rates",
  );
  await expect(
    page.getByRole("heading", { name: "Architecture overview" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit Website/i })).toHaveCount(0);
});

test("spanish loan case study page loads", async ({ page }) => {
  await page.goto("/es/projects/loan");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "libre inversión",
  );
  await expect(page.getByRole("heading", { name: "El reto" })).toBeVisible();
});
