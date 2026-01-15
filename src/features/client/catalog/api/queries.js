import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getClientProductsCached() {
  return unstable_cache(
    async () => {
      return prisma.product.findMany({
        include: { variants: true },
      });
    },
    ["client-products"],
    { revalidate: 60, tags: ["client-products"] }
  )();
}

export async function getClientCategoriesCached() {
  return unstable_cache(
    async () => {
      return prisma.category.findMany({
        include: { children: true },
      });
    },
    ["client-categories"],
    { revalidate: 60, tags: ["client-categories"] }
  )();
}

function buildCategoryWithProductsWhereClause(params) {
  const conditions = [];

  const formatFilter = (val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return val.split(",");
  };

  if (params.brands) {
    const brands = formatFilter(params.brands);
    if (brands.length > 0) {
      conditions.push({
        brand: {
          name: {
            in: brands,
            mode: "insensitive",
          },
        },
      });
    }
  }

  if (params.categories) {
    const categories = formatFilter(params.categories);
    if (categories.length > 0) {
      conditions.push({
        category: {
          name: {
            in: categories,
            mode: "insensitive",
          },
        },
      });
    }
  }

  if (params.sizes) {
    const sizes = formatFilter(params.sizes);
    if (sizes.length > 0) {
      conditions.push({
        variants: {
          some: {
            size: {
              in: sizes,
            },
          },
        },
      });
    }
  }

  if (params.minPrice || params.maxPrice) {
    conditions.push({
      price: {
        gte: Number(params.minPrice) || 0,
        lte: Number(params.maxPrice) || 1000,
      },
    });
  }

  return conditions.length > 0 ? { AND: conditions } : {};
}

export async function getCategoryWithProducts(slug, searchParams) {
  return unstable_cache(
    async () => {
      const category = await prisma.category.findUnique({
        where: { slug },
        include: {
          children: true,
        },
      });

      if (!category) return null;

      const childCategoryIds = category.children.map((child) => child.id);

      const childProducts =
        childCategoryIds.length > 0
          ? await prisma.product.findMany({
              where: {
                categoryId: { in: childCategoryIds },
                isArchived: false,
                ...buildCategoryWithProductsWhereClause(searchParams),
              },
              include: {
                brand: true,
                category: true,
                variants: true,
              },
            })
          : [];

      return {
        ...category,
        childProducts,
      };
    },
    [
      `category-products`,
      `slug-${slug}`,
      `brand-${searchParams.brands || ""}`,
      `categories-${searchParams.categories || ""}`,
      `minPrice-${searchParams.minPrice || ""}`,
      `maxPrice-${searchParams.maxPrice || ""}`,
      `sizes-${searchParams.sizes || ""}`,
      `sort-${searchParams.sort || ""}`,
    ],
    { revalidate: 60, tags: ["client-products", "client-categories"] }
  )();
}

export async function getAllFilterBrands() {
  return unstable_cache(
    async () => {
      return prisma.brand.findMany({ select: { id: true, name: true } });
    },
    ["client-filter-brands"],
    { revalidate: 3600, tags: ["client-filter-brands"] }
  )();
}
