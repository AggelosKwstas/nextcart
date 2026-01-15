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

export async function getCategoryWithProducts(slug) {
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
    [`category-products-${slug}`],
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

export async function getAllFilterColors() {
  return unstable_cache(
    async () => {
      const results = await prisma.product.findMany({
        distinct: ["color"],
        select: {
          color: true,
        },
        orderBy: {
          color: "asc",
        },
      });

      return results.map((item) => ({
        id: item.color,
        name: item.color,
      }));
    },
    ["client-filter-colors"],
    { revalidate: 3600, tags: ["client-filter-colors"] }
  )();
}
