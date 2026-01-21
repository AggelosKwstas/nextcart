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
    ["favouriteIds", userId],
    {
      tags: ["favouriteIds", `favouriteIds-${userId}`],
      revalidate: 60 * 60 * 24, // 24 hours
    }
  )();

export const getFavouriteProducts = (userId) =>
  unstable_cache(
    async () => {
      const products = await prisma.favourite.findMany({
        where: { userId },
        include: { product: true },
      });

      return products;
    },
    ["favouriteProducts", userId],
    {
      tags: ["favouriteProducts", `favouriteProducts-${userId}`],
      revalidate: 60 * 60 * 24, // 24 hours
    }
  )();
