import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getBrandsCached = withAdminAuth(
  async ({ query = "", sort = "newest", skip = 0, take = 10 }) => {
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
          skip,
          take,
        });
      },
      ["brands", query, sort, skip, take],
      { revalidate: 60, tags: ["brands"] }
    )();
  }
);

export const getBrandCountCached = withAdminAuth(async ({ query = "" }) => {
  return unstable_cache(
    async () => {
      return prisma.brand.count({
        where: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
      });
    },
    ["brand-count", query],
    { revalidate: 3600, tags: ["brands"] }
  )();
});
