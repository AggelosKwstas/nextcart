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

function filterOptions(filters) {
  const conditions = [];

  if (filters.status && filters.status.length > 0) {
    const statusArray = Array.isArray(filters.status)
      ? filters.status
      : filters.status.split(",").filter(Boolean);

    conditions.push({
      status: {
        in: statusArray,
      },
    });
  }
  if (filters.fromDate || filters.toDate) {
    const dateQuery = {};
    if (filters.fromDate) dateQuery.gte = filters.fromDate;
    if (filters.toDate) dateQuery.lte = filters.toDate;

    conditions.push({ createdAt: dateQuery });
  }

  if (filters.minPrice != null || filters.maxPrice != null) {
    const priceQuery = {};
    if (filters.minPrice != null) priceQuery.gte = Number(filters.minPrice);
    if (filters.maxPrice != null) priceQuery.lte = Number(filters.maxPrice);

    conditions.push({
      total: priceQuery,
    });
  }

  if (conditions.length === 0) return {};

  return {
    where: {
      AND: conditions,
    },
  };
}

export const getOrdersCached = withAdminAuth(
  async (columnInput, sort, filters, skip, take) => {
    const columnInputFiltered = filterOrders(columnInput);
    const filteredOptions = filterOptions(filters);

    const columnConditions = columnInputFiltered.where?.AND || [];
    const filterConditions = filteredOptions.where?.AND || [];
    const allConditions = [...columnConditions, ...filterConditions];

    const where = allConditions.length > 0 ? { AND: allConditions } : undefined;

    return unstable_cache(
      async () => {
        return prisma.order.findMany({
          ...(where && { where }),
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
          skip,
          take,
        });
      },
      [
        "orders",
        `id-${columnInput.id}`,
        `email-${columnInput.email}`,
        `sort-${sort}`,
        `status-${JSON.stringify(filters)}`,
        `skip-${skip}`,
        `take-${take}`,
      ],
      { revalidate: 60, tags: ["orders"] },
    )();
  },
);

export const getOrderCountCached = withAdminAuth(
  async (columnInput, filters, skip, take) => {
    const columnInputFiltered = filterOrders(columnInput);
    const filteredOptions = filterOptions(filters);

    const columnConditions = columnInputFiltered.where?.AND || [];
    const filterConditions = filteredOptions.where?.AND || [];
    const allConditions = [...columnConditions, ...filterConditions];

    const where = allConditions.length > 0 ? { AND: allConditions } : undefined;

    return unstable_cache(
      async () => {
        return prisma.order.count({
          ...(where && { where }),
        });
      },
      [
        "orders-count",
        `id-${columnInput.id}`,
        `email-${columnInput.email}`,
        `status-${JSON.stringify(filters)}`,
        `skip-${skip}`,
        `take-${take}`,
      ],
      { revalidate: 60, tags: ["orders"] },
    )();
  },
);
