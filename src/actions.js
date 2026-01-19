"use server";
import { prisma } from "@/lib/prisma";
import { unstable_cache, revalidateTag } from "next/cache";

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
      { revalidate: 3600, tags: ["auth-provider"] },
    );

    const provider = await getCachedProvider();
    return { success: true, provider };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

export async function getAddress(userId) {
  try {
    if (!userId) {
      return { success: false, error: "User ID is required" };
    }

    const getCachedAddress = unstable_cache(
      async () => {
        const address = await prisma.address.findUnique({
          where: { userId },
        });
        return address;
      },
      ["address", userId],
      { revalidate: 3600, tags: ["address"] },
    );

    const address = await getCachedAddress();
    return { success: true, address };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

export async function updateAddress(userId, addressData) {
  try {
    if (!userId) {
      return { success: false, error: "User ID is required" };
    }

    const address = await prisma.address.upsert({
      where: { userId },
      create: {
        userId,
        postalCode: addressData.postalCode,
        street: addressData.street,
        streetNumber: addressData.streetNumber,
      },
      update: {
        postalCode: addressData.postalCode,
        street: addressData.street,
        streetNumber: addressData.streetNumber,
      },
    });

    revalidateTag("address"); // Invalidate address cache

    return { success: true, address };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}
