import { test, expect } from "@playwright/test";

test("catalog shows products when available", async ({ page }) => {
  await page.goto("/client/catalog");

  await page.getByTestId("category-card").first().click();

  const categoryTitleLocator = page.getByTestId("category-title");
  await expect(categoryTitleLocator).toBeVisible();

  await expect(page).toHaveURL(/\/client\/catalog\/.+/);

  const productCards = page.getByTestId("product-card");
  const emptyState = page.getByTestId("empty-products-state");

  if ((await productCards.count()) > 0) {
    await expect(productCards.first()).toBeVisible();

    const firstProduct = productCards.first();
    const firstProductTitle = await firstProduct
      .getByTestId("product-title")
      .textContent();

    await firstProduct.click();

    await expect(page).toHaveURL(/\/client\/catalog\/.+\/.+/);

    await expect(page.getByTestId("product-info")).toBeVisible();
    await expect(page.getByTestId("product-title")).toHaveText(
      firstProductTitle,
    );
    await expect(page.getByTestId("product-brand")).toBeVisible();
    await expect(page.getByTestId("product-price")).toBeVisible();
    await expect(page.getByTestId("add-to-cart-button")).toBeVisible();
  } else {
    await expect(emptyState).toBeVisible();
  }
});

test("user can filter products by brand", async ({ page }) => {
  await page.goto("/client/catalog");
  await page.getByTestId("category-card").first().click();

  await expect(page.getByTestId("category-title")).toBeVisible();

  const brandFilter = page.getByTestId("brand-filter").first();
  await expect(brandFilter).toBeVisible();

  const label = await brandFilter.locator("label").textContent();

  await brandFilter.getByRole("checkbox").click();

  await expect
    .poll(
      async () => {
        const brands = await page
          .getByTestId("product-brand")
          .allTextContents();
        if (brands.length === 0) return true;
        return brands.every((b) =>
          b.toLowerCase().includes(label.toLowerCase()),
        );
      },
      {
        message: `Waiting for all products to be filtered by brand "${label}"`,
        timeout: 10000,
      },
    )
    .toBe(true);
});

test("user can sort by price", async ({ page }) => {
  await page.goto("/client/catalog");
  await page.getByTestId("category-card").first().click();

  await expect(page.getByTestId("category-title")).toBeVisible();

  const sortButton = page.getByTestId("sort-products");
  await expect(sortButton).toBeVisible();

  await sortButton.click();

  const priceAscButton = page.getByTestId("sort-price-asc");
  await expect(priceAscButton).toBeVisible();

  await priceAscButton.click();

  await expect
    .poll(
      async () => {
        const prices = await page
          .getByTestId("product-price")
          .allTextContents();
        const priceNumbers = prices.map((p) =>
          parseFloat(p.replace(/[^0-9.]/g, "")),
        );
        for (let i = 1; i < priceNumbers.length; i++) {
          if (priceNumbers[i] < priceNumbers[i - 1]) return false;
        }
        return true;
      },
      {
        message: "Waiting for products to be sorted by price ascending",
        timeout: 10000,
      },
    )
    .toBe(true);
});
