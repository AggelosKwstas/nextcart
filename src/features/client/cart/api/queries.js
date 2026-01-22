import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getCartItemsCount = (userId) => {
  return unstable_cache(
    async () => {
      if (!userId) return 0;
      const cart = await prisma.cart.findUnique({
        where: { userId },
        include: { items: true },
      });
      return cart?.items.length || 0;
    },
    ["cart-items", userId],
    { revalidate: 30, tags: ["cart-items", `cart-items-${userId}`] },
  )();
};

export const getCartItems = (userId) => {
  return unstable_cache(
    async () => {
      if (!userId) return [];
      const cart = await prisma.cart.findUnique({
        where: { userId },
        include: { items: true },
      });
      return cart?.items || [];
    },
    ["cart-items", userId],
    { revalidate: 30, tags: ["cart-items", `cart-items-${userId}`] },
  )();
};
