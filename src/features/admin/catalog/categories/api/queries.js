import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getCategoriesCached({
  query = "",
  sort = "newest",
  skip = 0,
  take = 10,
}) {
  return unstable_cache(
    async () => {
      const orderBy =
        sort === "oldest" ? { createdAt: "asc" } : { createdAt: "desc" };
      return prisma.category.findMany({
        where: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
        orderBy,
        skip,
        take,
      });
    },
    ["categories", query, sort, skip, take],
    { revalidate: 60, tags: ["categories"] }
  )();
}

export async function getCategoryCountCached({ query = "" }) {
  return unstable_cache(
    async () => {
      return prisma.category.count({
        where: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
      });
    },
    ["category-count", query],
    { revalidate: 3600, tags: ["categories"] }
  )();
}

export async function getAllCategoriesCached() {
  return unstable_cache(
    async () => {
      return prisma.category.findMany();
    },
    ["all-categories"],
    { revalidate: 3600, tags: ["categories"] }
  )();
}
