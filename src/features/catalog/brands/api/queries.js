import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getBrandsCached({ query = "" }) {
  return unstable_cache(
    async () => {
      return prisma.brand.findMany({
        where: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
        orderBy: { createdAt: "desc" },
      });
    },
    ["brands", query],
    { revalidate: 60, tags: ["brands", query] }
  )();
}
