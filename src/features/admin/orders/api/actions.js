"use server";

import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import { ORDER_STATUSES } from "@/features/admin/orders/contant";
import { pusherServer } from "@/lib/pusher";
import { createNotification } from "@/actions";

export const deleteOrderById = withAdminAuth(async (id, status) => {
  if (!ORDER_STATUSES.includes(status)) {
    return {
      success: false,
      error: "Invalid order status",
    };
  }

  try {
    const order = await prisma.order.delete({
      where: {
        id,
      },
    });
    updateTag("orders");
    return { success: true, data: order };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to delete order",
    };
  }
});

export async function newOrderPusherNotification(userId, orderId, data) {
  await pusherServer.trigger(`client-${userId}`, "order-status-updated", {
    title: "Order status updated",
    message: `Order with reference number ${orderId} has been updated`,
    data,
  });
}

export const updateOrderStatus = withAdminAuth(async (id, status) => {
  if (!ORDER_STATUSES.includes(status)) {
    return {
      success: false,
      error: "Invalid order status",
    };
  }

  try {
    const order = await prisma.order.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    const notification = await createNotification({
      userId: order.userId,
      title: `Order status updated: ${status}`,
      message: `Order with reference number ${order.id} has been updated`,
      type: status.toUpperCase(),
      audience: "client",
    });

    await newOrderPusherNotification(
      order.userId,
      order.id,
      notification.notification,
    );

    updateTag("orders");
    return { success: true, data: order };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to update order status",
    };
  }
});
