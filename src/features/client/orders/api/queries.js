import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export const getUserAddress = (userId) =>
  unstable_cache(
    async () => {
      const address = await prisma.address.findUnique({
        where: { userId },
      });
      return address;
    },
    ["userAddress", userId],
    {
      tags: ["userAddress", `userAddress-${userId}`],
      revalidate: 60 * 60 * 24, // 24 hours
    },
  )();

export const getCartItems = (userId) =>
  unstable_cache(
    async () => {
      const cartItems = await prisma.cartItem.findMany({
        where: {
          cart: {
            userId,
          },
        },
        include: {
          cart: {
            select: {
              id: true,
            },
          },
          variant: {
            include: {
              product: true,
            },
          },
        },
      });
      return { cartId: cartItems[0].cart.id, cartItems };
    },
    ["cart-items", userId],
    {
      tags: ["cart-items", `cart-items-${userId}`],
      revalidate: 60,
    },
  )();

export async function checkEventProcessed(eventId) {
  const event = await prisma.stripeEvent.findUnique({
    where: { id: eventId },
  });
  return !!event;
}

export async function checkOrderExists(stripeSessionId) {
  const order = await prisma.order.findUnique({
    where: { stripeSessionId },
  });
  return !!order;
}

export async function getUserCart(userId) {
  return prisma.cart.findUnique({
    where: { userId },
    select: { id: true, userId: true },
  });
}

export async function getUserOrders(userId) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      address: true,
      items: true,
    },
  });
}
