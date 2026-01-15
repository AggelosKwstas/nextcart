"use server";

import { getFilteredProducts } from "./queries";

export async function loadMoreProducts(categoryIds, filters, page, limit) {
  const { products } = await getFilteredProducts(
    categoryIds,
    filters,
    page,
    limit
  );
  return products;
}
