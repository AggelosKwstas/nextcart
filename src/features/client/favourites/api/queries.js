import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getFavouriteIds = (userId) =>
  unstable_cache(
    async () => {
      const favourites = await prisma.favourite.findMany({
        where: { userId },
        select: { productId: true },
      });
      return favourites.map((f) => f.productId);
    },
    ["favourites", userId],
    {
      tags: ["favourites", `favourites-${userId}`],
      revalidate: 60 * 60 * 24, // 24 hours
    }
  )();
