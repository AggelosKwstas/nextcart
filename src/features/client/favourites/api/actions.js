"use server";

import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";

export async function toggleFavouriteAction(userId, productId) {
  const existing = await prisma.favourite.findFirst({
    where: { userId, productId },
  });

  if (existing) {
    await prisma.favourite.delete({ where: { id: existing.id } });
    updateTag(`favouriteIds-${userId}`);
    updateTag(`favouriteProducts-${userId}`);

    return { success: true, favourited: false };
  } else {
    await prisma.favourite.create({ data: { userId, productId } });
    updateTag(`favouriteIds-${userId}`);
    updateTag(`favouriteProducts-${userId}`);
    return { success: true, favourited: true };
  }
}
