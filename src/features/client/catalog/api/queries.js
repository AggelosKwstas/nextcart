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
    { revalidate: 60, tags: ["client-products"] },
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
    { revalidate: 60, tags: ["client-categories"] },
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

function buildCategoryWithProductsOrderByClause(sort) {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "price_asc":
      return { price: "asc" };
    case "price_desc":
      return { price: "desc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
}

export async function getCategoryWithChildren(slug) {
  return unstable_cache(
    async () => {
      return prisma.category.findUnique({
        where: { slug },
        include: { children: true },
      });
    },
    [`category-${slug}`],
    { revalidate: 3600, tags: ["client-categories"] },
  )();
}

export async function getFilteredProducts(
  categoryIds,
  searchParams,
  page = 1,
  limit = 20,
) {
  const skip = (page - 1) * limit;

  return unstable_cache(
    async () => {
      const whereClause = {
        categoryId: { in: categoryIds },
        isArchived: false,
        ...buildCategoryWithProductsWhereClause(searchParams),
      };

      const [products, total] = await Promise.all([
        prisma.product.findMany({
          where: whereClause,
          orderBy: buildCategoryWithProductsOrderByClause(searchParams.sort),
          include: {
            brand: true,
            category: true,
            variants: true,
          },
          skip,
          take: limit,
        }),
        prisma.product.count({ where: whereClause }),
      ]);

      return { products, total };
    },
    [
      `products`,
      `categoryIds-${categoryIds.join(",")}`,
      `brand-${searchParams.brands || ""}`,
      `categories-${searchParams.categories || ""}`,
      `minPrice-${searchParams.minPrice || ""}`,
      `maxPrice-${searchParams.maxPrice || ""}`,
      `sizes-${searchParams.sizes || ""}`,
      `sort-${searchParams.sort || ""}`,
      `page-${page}`,
      `limit-${limit}`,
    ],
    { revalidate: 60, tags: ["client-products"] },
  )();
}

export async function getAllFilterBrands() {
  return unstable_cache(
    async () => {
      return prisma.brand.findMany({ select: { id: true, name: true } });
    },
    ["client-filter-brands"],
    { revalidate: 3600, tags: ["client-filter-brands"] },
  )();
}

export async function getProductBySlug(slug) {
  return unstable_cache(
    async () => {
      return prisma.product.findUnique({
        where: { slug },
        include: {
          brand: true,
          category: true,
          variants: true,
        },
      });
    },
    [`product-${slug}`],
    { revalidate: 60, tags: ["client-products"] },
  )();
}

export async function getLatestProducts() {
  return unstable_cache(
    async () => {
      return prisma.product.findMany({
        where: { isArchived: false },
        orderBy: { createdAt: "desc" },
        take: 12,
        select: {
          price: true,
          images: true,
          description: true,
          title: true,
          slug: true,
          category: true,
        },
      });
    },
    ["client-latest-products"],
    { revalidate: 60, tags: ["client-latest-products"] },
  )();
}
