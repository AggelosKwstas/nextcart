import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getProductsCached({ query, skip, take }) {
  const whereClause = query
    ? {
        title: {
          contains: query,
          mode: "insensitive",
        },
      }
    : {};

  return unstable_cache(
    async () => {
      return prisma.product.findMany({
        where: whereClause,
        include: { variants: true },
        orderBy: { createdAt: "desc" },
        skip,
        take,
      });
    },
    ["products", `query-${query}`, `page-${skip}-${take}`],
    { revalidate: 60 }
  )();
}

export async function getProductCountCached({ query }) {
  const whereClause = query
    ? {
        title: {
          contains: query,
          mode: "insensitive",
        },
      }
    : {};

  return unstable_cache(
    async () => {
      return prisma.product.count({ where: whereClause });
    },
    ["product-count", `query-${query}`],
    { revalidate: 60 }
  )();
}
