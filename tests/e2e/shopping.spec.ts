import { expect, test, type Page } from "@playwright/test";

async function fillCheckout(page: Page, overrides: { phone?: string } = {}) {
  await page.getByLabel("Email", { exact: true }).fill("fan@example.com");
  await page.getByLabel("Full name").fill("Rafi Ahmed");
  await page.getByLabel("Mobile number").fill(overrides.phone ?? "01712345678");
  await page.getByLabel("Division").selectOption("Dhaka");
  await page.getByLabel("District").selectOption("Dhaka");
  await page.getByLabel("Area / thana").fill("Dhanmondi");
  await page.getByLabel("Address", { exact: true }).fill("House 12, Road 7");
}

async function chooseSize(page: Page, size: string) {
  await page
    .locator("fieldset label", { hasText: new RegExp(`^${size}`) })
    .first()
    .click();
}

test("browse → filter → product → size → bag → cash-on-delivery order → account @mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Wear the game." })).toBeVisible();

  await page.goto("/shop");
  await page.getByRole("navigation", { name: "Sports" }).getByRole("link", { name: "Football" }).click();
  await expect(page).toHaveURL(/\/shop\/football/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Football jerseys");

  await page.getByRole("link", { name: "Riverside Stripes Home Jersey" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Riverside Stripes Home Jersey");

  // Adding without a size asks for one.
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("Please choose a size.")).toBeVisible();

  await chooseSize(page, "L");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  const bag = page.getByRole("dialog", { name: /Your bag/ });
  await expect(bag).toBeVisible();
  await expect(bag.getByText("Riverside Stripes Home Jersey")).toBeVisible();
  await bag.getByRole("link", { name: "Checkout" }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Checkout" })).toBeVisible();
  await fillCheckout(page);
  await expect(page.getByText(/Inside Dhaka:/).first()).toBeVisible();
  await page.getByRole("button", { name: /Place order/ }).click();

  await expect(page.getByRole("heading", { name: /Thanks, Rafi! Your order is in\./ })).toBeVisible();
  const orderId = (await page.getByText(/^KL-/).first().textContent())?.trim();
  expect(orderId).toMatch(/^KL-/);

  await page.goto("/account");
  await expect(page.getByText(orderId!)).toBeVisible();
  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: "Your bag is empty" })).toBeVisible();
});

test("live customizer previews lettering, requires review, and carries it to the bag", async ({ page }) => {
  await page.goto("/product/tiger-green-odi");
  await chooseSize(page, "M");
  await page.getByText("Add name & number").click();
  const stage = page.locator("#product-stage");
  await expect(stage.getByText("Live preview")).toBeVisible();

  await page.getByRole("textbox", { name: "Name", exact: true }).fill("mushfiq");
  await page.getByRole("textbox", { name: "Number", exact: true }).fill("15");
  // The preview switches to the jersey back and renders the typed lettering directly on it.
  await expect(stage.getByRole("button", { name: "Back" })).toHaveAttribute("aria-pressed", "true");
  await expect(stage.getByRole("button", { name: "On player" })).toHaveCount(0);
  const jersey = stage.locator('svg[aria-label$=", back view"]');
  await expect(jersey.locator("textPath").first()).toHaveText("MUSHFIQ");
  await expect(jersey.locator("text", { hasText: /^15$/ })).toBeVisible();

  // Invalid characters block adding.
  await page.getByRole("textbox", { name: "Name", exact: true }).fill("R2D2");
  await expect(page.getByText("Use letters, spaces, dots, apostrophes or hyphens only.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Review & add to bag" })).toBeDisabled();
  await page.getByRole("textbox", { name: "Name", exact: true }).fill("MUSHFIQ");

  await page.getByRole("button", { name: "Review & add to bag" }).click();
  const review = page.getByRole("dialog", { name: "Review your jersey" });
  await expect(review.locator("dd", { hasText: "MUSHFIQ" })).toBeVisible();
  const confirm = review.getByRole("button", { name: /Add to bag/ });
  await expect(confirm).toBeDisabled();
  await review.getByText("I've checked the spelling and number").click();
  await confirm.click();

  await page.goto("/cart");
  await expect(page.getByText("Custom:")).toBeVisible();
  await expect(page.getByText("#15")).toBeVisible();
});

test("sold-out sizes cannot be selected", async ({ page }) => {
  await page.goto("/product/midnight-striker-home");
  const xxl = page.locator("fieldset label", { hasText: /^XXL/ }).locator("input");
  await expect(xxl).toBeDisabled();
});

test("checkout shows a validation summary for missing details", async ({ page }) => {
  await page.goto("/product/academy-training-top");
  await chooseSize(page, "M");
  await page.getByRole("button", { name: "Buy now" }).click();
  await expect(page).toHaveURL(/\/checkout/);
  await page.getByRole("button", { name: /Place order/ }).click();
  const summary = page.getByRole("alert").filter({ hasText: "Please fix" });
  await expect(summary).toBeVisible();
  await expect(summary.getByText("Enter a valid email address.")).toBeVisible();
  await fillCheckout(page, { phone: "12345" });
  await page.getByRole("button", { name: /Place order/ }).click();
  await expect(page.getByText("Enter a valid Bangladeshi mobile number, e.g. 01712345678.").first()).toBeVisible();
});

test("a failed wallet payment keeps the bag and shows an error", async ({ page }) => {
  await page.goto("/product/academy-training-top");
  await chooseSize(page, "L");
  await page.getByRole("button", { name: "Buy now" }).click();
  await fillCheckout(page);
  await page.getByRole("radio", { name: /^bKash/ }).check();
  await page.getByRole("button", { name: /Place order/ }).click();
  const payment = page.getByRole("dialog", { name: "bKash payment" });
  await payment.getByRole("button", { name: "Simulate failed payment" }).click();
  await expect(page.getByText("Payment didn't go through")).toBeVisible();
  await expect(page).toHaveURL(/\/checkout/);
  await expect(page.getByRole("complementary").getByText("Academy Training Jersey")).toBeVisible();
});

test("filters update the URL and can be cleared", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("complementary", { name: "Filters" }).getByLabel("Cricket").check();
  await expect(page).toHaveURL(/sport=Cricket/);
  await expect(page.getByRole("link", { name: "Remove filter Cricket" })).toBeVisible();
  await page.getByRole("link", { name: "Clear all" }).click();
  await expect(page).toHaveURL(/\/shop$/);
});
