import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getBrandsCached({ query = "", sort = "newest" }) {
  return unstable_cache(
    async () => {
      const orderBy =
        sort === "oldest" ? { createdAt: "asc" } : { createdAt: "desc" };
      return prisma.brand.findMany({
        where: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
        orderBy,
      });
    },
    ["brands", query, sort],
    { revalidate: 60, tags: ["brands"] }
  )();
}
