import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

function buildWhereClause(query, status, inventory, brand) {
  const where = {};

  if (query) {
    where.title = { contains: query, mode: "insensitive" };
  }

  if (status === "active") where.isArchived = false;
  if (status === "archived") where.isArchived = true;

  if (inventory === "in_stock") {
    where.variants = { some: { stock: { gt: 10 } } };
  } else if (inventory === "low_stock") {
    where.variants = { some: { stock: { gt: 0, lte: 10 } } };
  } else if (inventory === "out_of_stock") {
    where.variants = { every: { stock: 0 } };
  }

  if (brand) {
    where.brand = { contains: brand };
  }

  return where;
}

export async function getProductsCached({
  query,
  sort,
  status,
  inventory,
  brand,
  skip,
  take,
}) {
  const where = buildWhereClause(query, status, inventory, brand);
  const orderBy =
    sort === "oldest" ? { createdAt: "asc" } : { createdAt: "desc" };

  return unstable_cache(
    async () => {
      return prisma.product.findMany({
        where,
        include: { variants: true },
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
    ],
    { revalidate: 60 }
  )();
}

export async function getProductCountCached({
  query,
  status,
  inventory,
  brand,
}) {
  const where = buildWhereClause(query, status, inventory, brand);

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
    ],
    { revalidate: 60 }
  )();
}

export async function getProductBrands() {
  return unstable_cache(
    async () => {
      const products = await prisma.product.findMany({
        distinct: ["brand"],
        select: { brand: true },
        orderBy: { brand: "asc" },
      });
      return products.map((p) => p.brand);
    },
    ["product-brands"],
    { revalidate: 3600 }
  )();
}
