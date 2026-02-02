import { test, expect } from "@playwright/test";
import { clearCart } from "./helper";

test.beforeEach(async () => {
  await clearCart(process.env.TEST_USER_NAME);
});

test.afterEach(async () => {
  await clearCart(process.env.TEST_USER_NAME);
});

test("cart items increment and show on cart drawer", async ({ page }) => {
  await page.goto("/client/catalog", { waitUntil: "networkidle" });
  await page.getByTestId("category-card").first().click();

  await page.waitForSelector('[data-testid="product-card"]', {
    state: "visible",
  });

  const initialCountText = await page
    .getByTestId("cart-items-count")
    .textContent();
  const initialCount = parseInt(initialCountText || "0", 10);

  const productCard = page.getByTestId("product-card").first();
  await productCard.click();

  await page.getByTestId("size-button").first().click();
  await page.getByTestId("add-to-cart-button").click();

  await expect(page.getByTestId("cart-items-count")).toHaveText(
    (initialCount + 1).toString(),
  );

  const cartTrigger = page.getByTestId("cart-trigger");
  await cartTrigger.click();

  await expect(page.getByTestId("cart-loading")).toBeHidden();

  await expect(page.getByTestId("cart-items")).toBeVisible();

  const cartItems = page.getByTestId("cart-items");
  const count = await cartItems.count();
  expect(count).toBeGreaterThanOrEqual(1);
});
