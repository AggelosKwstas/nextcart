import { test, expect } from "@playwright/test";

test("user completes payment", async ({ page }) => {
  await page.goto("/client/catalog", { waitUntil: "networkidle" });
  await page.getByTestId("category-card").first().click();

  await page.waitForSelector('[data-testid="product-card"]', {
    state: "visible",
  });

  await page.getByTestId("product-card").first().click();

  await page.getByTestId("size-button").first().click();
  await page.getByTestId("add-to-cart-button").click();

  await expect(page.getByTestId("cart-items-count")).not.toHaveText("0");

  const cartTrigger = page.getByTestId("cart-trigger");

  await cartTrigger.click();

  await expect(page.getByTestId("cart-loading")).toBeHidden();

  await page.getByTestId("checkout-button").click();

  await expect(page).toHaveURL("/client/checkout");

  await expect(page.getByTestId("loader")).toBeHidden();

  await page.getByTestId("payment-button").click();

  await expect(page).toHaveURL(/checkout.stripe.com/);

  await page.fill('[name="cardNumber"]', "4242424242424242");
  await page.fill('[name="cardExpiry"]', "12/34");
  await page.fill('[name="cardCvc"]', "123");
  await page.fill('[name="billingName"]', "Test User");

  await page.getByRole("button", { name: /pay/i }).click();
  await expect(page).toHaveURL(/\/client\/checkout\/success/, {
    timeout: 30000,
  });
});
