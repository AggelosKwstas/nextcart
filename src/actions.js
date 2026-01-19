"use server";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getAuthProvider(userId) {
  try {
    if (!userId) {
      return { success: false, error: "User ID is required" };
    }

    const getCachedProvider = unstable_cache(
      async () => {
        const account = await prisma.account.findFirst({
          where: { userId },
          select: { providerId: true },
        });
        return account?.providerId;
      },
      ["auth-provider", userId],
      { revalidate: 3600, tags: ["auth-provider"] }, // Cache for 1 hour
    );

    const provider = await getCachedProvider();
    return { success: true, provider };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}
