import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

function parseArrayParam(param) {
  if (!param) return null;
  if (Array.isArray(param)) return param;
  return param.split(",").map((s) => s.trim());
}

function buildWhereClause(query, status, inventory, brand, size) {
  const conditions = [];

  if (query) {
    conditions.push({ title: { contains: query, mode: "insensitive" } });
  }

  const sizeArray = parseArrayParam(size);
  if (sizeArray) {
    conditions.push({
      variants: { some: { size: { in: sizeArray }, stock: { gt: 0 } } },
    });
  }

  if (inventory === "in_stock") {
    conditions.push({
      variants: { some: { stock: { gt: 10 } } },
    });
  } else if (inventory === "low_stock") {
    conditions.push({
      variants: { some: { stock: { gt: 0, lte: 10 } } },
    });
  } else if (inventory === "out_of_stock") {
    conditions.push({
      variants: { every: { stock: 0 } },
    });
  }

  if (status === "active") conditions.push({ isArchived: false });
  if (status === "archived") conditions.push({ isArchived: true });

  const brandArray = parseArrayParam(brand);
  if (brandArray) {
    conditions.push({ brand: { name: { in: brandArray } } });
  }

  return conditions.length > 0 ? { AND: conditions } : {};
}

export const getProductsCached = withAdminAuth(
  async ({ query, sort, status, inventory, brand, skip, take, size }) => {
    const where = buildWhereClause(query, status, inventory, brand, size);
    const orderBy =
      sort === "oldest" ? { createdAt: "asc" } : { createdAt: "desc" };

    return unstable_cache(
      async () => {
        return prisma.product.findMany({
          where,
          include: { variants: true, brand: true },
          orderBy,
          skip,
          take,
        });
      },
      [
        "products",
        `query-${query}`,
        `sort-${sort}`,
        `page-${skip}-${take}`,
        `status-${status}`,
        `inventory-${inventory}`,
        `brand-${brand}`,
        `size-${size}`,
      ],
      { revalidate: 60, tags: ["products"] }
    )();
  }
);

export const getProductCountCached = withAdminAuth(
  async ({ query, status, inventory, brand, size }) => {
    const where = buildWhereClause(query, status, inventory, brand, size);

    return unstable_cache(
      async () => {
        return prisma.product.count({ where });
      },
      [
        "product-count",
        `query-${query}`,
        `status-${status}`,
        `inventory-${inventory}`,
        `brand-${brand}`,
        `size-${size}`,
      ],
      { revalidate: 60, tags: ["products"] }
    )();
  }
);

export const getAllBrands = withAdminAuth(async () => {
  return unstable_cache(
    async () =>
      prisma.brand.findMany({
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      }),
    ["all-brands"],
    { revalidate: 3600, tags: ["brands"] }
  )();
});

export const getAllCategories = withAdminAuth(async () => {
  return unstable_cache(
    async () =>
      prisma.category.findMany({
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      }),
    ["all-categories"],
    { revalidate: 3600, tags: ["categories"] }
  )();
});
