import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

function filterOrders(columnInput) {
  const conditions = [];

  if (columnInput.id) {
    conditions.push({ id: columnInput.id });
  }

  if (columnInput.email) {
    conditions.push({
      user: {
        email: {
          contains: columnInput.email,
          mode: "insensitive",
        },
      },
    });
  }

  if (conditions.length === 0) return {};

  return {
    where: {
      AND: conditions,
    },
  };
}

export const getOrdersCached = withAdminAuth(async (columnInput) => {
  const columnInputFiltered = filterOrders(columnInput);
  return unstable_cache(
    async () => {
      return prisma.order.findMany({
        ...columnInputFiltered,
        include: {
          user: {
            select: {
              email: true,
            },
          },

          _count: {
            select: {
              items: true,
            },
          },
        },
      });
    },
    ["orders", `id-${columnInput.id}`, `email-${columnInput.email}`],
    { revalidate: 60, tags: ["orders"] },
  )();
});
