import { describe, it, expect, vi, beforeEach } from "vitest";
import { mockDeep, mockReset } from "vitest-mock-extended";

vi.mock("@/lib/prisma", () => ({
  prisma: mockDeep(),
}));

vi.mock("next/cache", () => ({
  unstable_cache: (fn) => fn,
  updateTag: vi.fn(),
  revalidateTag: vi.fn(),
}));

import { prisma } from "@/lib/prisma";
import { getFilteredProducts } from "@/features/client/catalog/api/queries";

const mockChildCategoryIds = ["cat-child-1", "cat-child-2", "cat-child-3"];

const mockProducts = [
  {
    id: "prod-1",
    title: "Classic White T-Shirt",
    description: "A comfortable cotton t-shirt",
    brandId: "brand-1",
    categoryId: "cat-child-1",
    price: 29.99,
    gender: "Unisex",
    images: ["/images/tshirt1.jpg"],
    isArchived: false,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    slug: "classic-white-tshirt",
    favourites: [],
    category: { id: "cat-child-1", name: "T-Shirts", slug: "t-shirts" },
    brand: { id: "brand-1", name: "Nike", slug: "nike" },
    variants: [
      { id: "var-1", size: "M", stock: 10 },
      { id: "var-2", size: "L", stock: 5 },
    ],
  },
  {
    id: "prod-2",
    title: "Premium Hoodie",
    description: "Warm and stylish hoodie",
    brandId: "brand-2",
    categoryId: "cat-child-2",
    price: 79.99,
    gender: "Men",
    images: ["/images/hoodie1.jpg"],
    isArchived: false,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
    slug: "premium-hoodie",
    favourites: [],
    category: { id: "cat-child-2", name: "Hoodies", slug: "hoodies" },
    brand: { id: "brand-2", name: "Adidas", slug: "adidas" },
    variants: [
      { id: "var-3", size: "S", stock: 8 },
      { id: "var-4", size: "M", stock: 12 },
    ],
  },
  {
    id: "prod-3",
    title: "Winter Jacket",
    description: "Insulated winter jacket",
    brandId: "brand-1",
    categoryId: "cat-child-3",
    price: 149.99,
    gender: "Women",
    images: ["/images/jacket1.jpg"],
    isArchived: false,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
    slug: "winter-jacket",
    favourites: [],
    category: { id: "cat-child-3", name: "Jackets", slug: "jackets" },
    brand: { id: "brand-1", name: "Nike", slug: "nike" },
    variants: [
      { id: "var-5", size: "M", stock: 3 },
      { id: "var-6", size: "L", stock: 7 },
    ],
  },
];

describe("Client Product Actions", () => {
  beforeEach(() => {
    mockReset(prisma);
  });

  describe("getFilteredProducts", () => {
    it("should return products with default params", async () => {
      prisma.product.findMany.mockResolvedValue(mockProducts);

      const result = await (
        await getFilteredProducts(mockChildCategoryIds, {})
      ).products;

      expect(result).toEqual(mockProducts);
      expect(result.length).toBe(mockProducts.length);
      expect(prisma.product.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.product.findMany).toHaveBeenCalledWith({
        where: { categoryId: { in: mockChildCategoryIds }, isArchived: false },
        include: {
          brand: true,
          category: true,
          variants: true,
        },
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 20,
      });
    });

    it("should return products with brand filter", async () => {
      const mockAdidasProduct = mockProducts.filter(
        (product) => product.brand.name === "Adidas",
      );
      prisma.product.findMany.mockResolvedValue(mockAdidasProduct);

      const result = await (
        await getFilteredProducts(mockChildCategoryIds, { brands: "Adidas" })
      ).products;

      expect(result).toEqual(mockAdidasProduct);
      expect(prisma.product.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.product.findMany).toHaveBeenCalledWith({
        where: {
          categoryId: { in: mockChildCategoryIds },
          isArchived: false,
          AND: [
            {
              brand: {
                name: {
                  in: ["Adidas"],
                  mode: "insensitive",
                },
              },
            },
          ],
        },
        include: {
          brand: true,
          category: true,
          variants: true,
        },
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 20,
      });
    });
  });
});
