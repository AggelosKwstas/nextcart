import { describe, it, expect, vi, beforeEach } from "vitest";
import { mockDeep, mockReset } from "vitest-mock-extended";

vi.mock("@/lib/guards", () => ({
  withAdminAuth: (fn) => fn,
}));

vi.mock("@/lib/prisma", () => ({
  prisma: mockDeep(),
}));

vi.mock("next/cache", () => ({
  unstable_cache: (fn) => fn,
  updateTag: vi.fn(),
  revalidateTag: vi.fn(),
}));

import { prisma } from "@/lib/prisma";
import {
  getProductsCached,
  getProductCountCached,
} from "@/features/admin/catalog/products/api/queries";

const mockProducts = [
  {
    id: "prod-1",
    title: "Classic T-Shirt",
    description: "example 1",
    brandId: "brand-1",
    categoryId: "cat-1",
    price: 1999,
    gender: "Men",
    images: [],
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    slug: "classic-t-shirt",
    favourites: [],
    category: {},
    brand: {},
    variants: [],
  },
  {
    id: "prod-2",
    title: "Test Runner Shoes",
    description: "example 2",
    brandId: "brand-2",
    categoryId: "cat-2",
    price: 2999,
    gender: "Women",
    images: [],
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    slug: "test-runner-shoes",
    favourites: [],
    category: {},
    brand: {},
    variants: [],
  },
  {
    id: "prod-3",
    title: "Professional Test Gear",
    description: "example 3",
    brandId: "brand-3",
    categoryId: "cat-3",
    price: 3999,
    gender: "Unisex",
    images: [],
    isArchived: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    slug: "prof-test-gear",
    favourites: [],
    category: {},
    brand: {},
    variants: [],
  },
];

const mockParams = {
  query: "",
  sort: "newest",
  status: null,
  inventory: null,
  brand: null,
  size: null,
  skip: 0,
  take: 10,
};

describe("Product Actions", () => {
  beforeEach(() => {
    mockReset(prisma);
  });

  describe("getProductsCached", () => {
    it("should return products with default params", async () => {
      prisma.product.findMany.mockResolvedValue(mockProducts);

      const result = await getProductsCached(mockParams);

      expect(result).toEqual(mockProducts);
      expect(prisma.product.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.product.findMany).toHaveBeenCalledWith({
        where: {},
        include: { variants: true, brand: true },
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 10,
      });
    });

    it("should return products with query", async () => {
      const testProducts = mockProducts.filter((p) =>
        p.title.toLowerCase().includes("test"),
      );
      prisma.product.findMany.mockResolvedValue(testProducts);
      const result = await getProductsCached({ ...mockParams, query: "test" });

      expect(result).toEqual(testProducts);
      expect(prisma.product.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.product.findMany).toHaveBeenCalledWith({
        where: {
          AND: [{ title: { contains: "test", mode: "insensitive" } }],
        },
        include: { variants: true, brand: true },
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 10,
      });
    });
  });

  describe("getProductCountCached", () => {
    it("should return product count with default params", async () => {
      prisma.product.count.mockResolvedValue(mockProducts.length);

      const result = await getProductCountCached(mockParams);

      expect(result).toEqual(mockProducts.length);
      expect(prisma.product.count).toHaveBeenCalledTimes(1);
      expect(prisma.product.count).toHaveBeenCalledWith({
        where: {},
      });
    });
  });
});
