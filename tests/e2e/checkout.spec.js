import { test, expect } from "@playwright/test";
import { clearCart, getUserAddress } from "./helper";

test.beforeEach(async () => {
  await clearCart(process.env.TEST_USER_NAME);
});

test.afterEach(async () => {
  await clearCart(process.env.TEST_USER_NAME);
});

test("Correct checkout item and address", async ({ page }) => {
  await page.goto("/client/catalog", { waitUntil: "networkidle" });
  await page.getByTestId("category-card").first().click();

  await page.waitForSelector('[data-testid="product-card"]', {
    state: "visible",
  });

  const productCard = page.getByTestId("product-card").first();
  const productTitle = await productCard
    .getByTestId("product-title")
    .textContent();
  const productPrice = await productCard
    .getByTestId("product-price")
    .textContent();
  await productCard.click();

  await page.getByTestId("size-button").first().click();
  await page.getByTestId("add-to-cart-button").click();

  await expect(page.getByTestId("cart-items-count")).not.toHaveText("0");

  const cartTrigger = page.getByTestId("cart-trigger");

  await cartTrigger.click();

  await expect(page.getByTestId("cart-loading")).toBeHidden();

  await page.getByTestId("checkout-button").click();

  await expect(page).toHaveURL("/client/checkout");

  await expect(page.getByTestId("loader").first()).toBeHidden();
  await expect(page.getByTestId("loader").nth(1)).toBeHidden();

  const address = await getUserAddress(process.env.TEST_USER_NAME);

  await expect(page.getByTestId("address-street")).toHaveText(
    address.street + ",",
  );
  await expect(page.getByTestId("address-street-number")).toHaveText(
    address.streetNumber,
  );
  await expect(page.getByTestId("address-postal-code")).toHaveText(
    address.postalCode,
  );

  await expect(page.getByTestId("checkout-item-title")).toHaveText(
    productTitle,
  );

  let numericPrice = parseFloat(productPrice.replace(/[$\s]/g, ""));
  if (numericPrice <= 100) {
    numericPrice += 5;
  }
  const checkoutTotalText = await page
    .getByTestId("checkout-total")
    .textContent();
  const checkoutNumericPrice = parseFloat(
    checkoutTotalText.replace(/[$\s]/g, ""),
  );

  expect(checkoutNumericPrice).toBe(numericPrice);
});
