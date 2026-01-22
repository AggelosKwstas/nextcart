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
