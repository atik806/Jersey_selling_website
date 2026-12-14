import { expect, test } from "@playwright/test";

test("featured collection controls switch products and destination @mobile", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Your next favourite." });
  const controls = section.getByRole("group", { name: "Featured collections" });
  await expect(controls.getByRole("button", { name: "New arrivals", exact: true })).toHaveAttribute("aria-pressed", "true");

  const retro = controls.getByRole("button", { name: "The retro edit" });
  await retro.focus();
  await page.keyboard.press("Enter");
  await expect(retro).toHaveAttribute("aria-pressed", "true");
  const products = section.getByRole("region", { name: "The retro edit" });
  await expect(products.locator("article")).toHaveCount(4);
  for (const label of await products.locator("article > div:last-child > p").allTextContents()) {
    expect(label).toContain("Retro");
  }
  await expect(section.getByRole("link", { name: "Explore the retro edit" })).toHaveAttribute("href", "/collections/retro");

  await controls.getByRole("button", { name: "Best sellers", exact: true }).click();
  await expect(section.getByRole("region", { name: "Best sellers" }).locator("article")).toHaveCount(4);
  await expect(section.getByRole("link", { name: "Explore best sellers" })).toHaveAttribute("href", "/shop?sort=rating");
});

test("storefront fits narrow phones and desktop screens @mobile", async ({ page }) => {
  for (const width of [360, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Wear the game.", level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `Horizontal overflow at ${width}px`).toBe(false);
  }
});

test("newsletter validates email and discloses its demo result @mobile", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign up", exact: true }).click();
  await expect(page.locator("#newsletter-error")).toBeVisible();
  await page.getByRole("textbox", { name: "Email address", exact: true }).fill("fan@example.com");
  await page.getByRole("button", { name: "Sign up", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "No subscription was created." })).toBeVisible();
});
