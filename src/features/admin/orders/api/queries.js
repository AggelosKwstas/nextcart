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

function sortOrders(sort) {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "id-asc":
      return { id: "asc" };
    case "id-desc":
      return { id: "desc" };
    case "email-asc":
      return {
        user: {
          email: "asc",
        },
      };
    case "email-desc":
      return {
        user: {
          email: "desc",
        },
      };
    case "total-desc":
      return {
        total: {
          _sum: "desc",
        },
      };
    case "total-asc":
      return {
        total: {
          _sum: "asc",
        },
      };
    case "items-desc":
      return {
        items: {
          _count: "desc",
        },
      };
    case "items-asc":
      return {
        items: {
          _count: "asc",
        },
      };
    default:
      return { createdAt: "desc" };
  }
}

export const getOrdersCached = withAdminAuth(async (columnInput, sort) => {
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
        orderBy: sortOrders(sort),
      });
    },
    [
      "orders",
      `id-${columnInput.id}`,
      `email-${columnInput.email}`,
      `sort-${sort}`,
    ],
    { revalidate: 60, tags: ["orders"] },
  )();
});
