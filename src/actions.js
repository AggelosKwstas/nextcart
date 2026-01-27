"use server";
import { prisma } from "@/lib/prisma";
import { unstable_cache, updateTag } from "next/cache";
import { pusherServer } from "@/lib/pusher";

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

    updateTag("address"); // Invalidate address cache

    return { success: true, address };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

export async function getNotifications(userId, role) {
  const whereClause =
    role === "client" ? { userId, audience: role } : { audience: role };

  try {
    if (!userId) {
      return { success: false, error: "User ID is required" };
    }

    if (!role) {
      return { success: false, error: "Audience is required" };
    }

    const getCachedNotifications = unstable_cache(
      async () => {
        const notifications = await prisma.notification.findMany({
          where: whereClause,
        });
        return notifications;
      },
      ["notifications", userId, role],
      { revalidate: 3600, tags: ["notifications"] },
    );

    const notifications = await getCachedNotifications();
    return { success: true, notifications };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

export async function createNotification({
  userId,
  title,
  message = "",
  type = "INFO",
  audience,
}) {
  try {
    if (!userId) {
      return { success: false, error: "User ID is required" };
    }

    const notification = await prisma.notification.create({
      data: {
        userId,
        title,
        message,
        type,
        audience,
      },
    });

    updateTag("notifications");

    return { success: true, notification };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

export async function newOrderNotification(orderId) {
  await pusherServer.trigger("new-order-created", "new-order-created", {
    title: "New order created",
    message: `New order with reference number ${orderId} has been created`,
  });
}
