"use server";

import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import { ORDER_STATUSES } from "@/features/admin/orders/contant";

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
    updateTag("orders");
    return { success: true, data: order };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to update order status",
    };
  }
});
