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
import { fetchCartItems } from "@/features/client/cart/api/actions";
import { getOrCreateCart, addToCart } from "@/features/client/cart/api/actions";

const mockVariant = {
  id: "variant-1",
  productId: "prod-1",
  size: "M",
  stock: 10,
  product: {
    id: "prod-1",
    title: "Classic White T-Shirt",
    price: 29.99,
    images: ["/images/tshirt1.jpg"],
    slug: "classic-white-tshirt",
  },
};

const mockCartItems = [
  {
    id: "cart-item-1",
    cartId: "cart-1",
    variantId: "variant-1",
    quantity: 2,
    variant: {
      id: "variant-1",
      productId: "prod-1",
      size: "M",
      stock: 10,
      product: {
        id: "prod-1",
        title: "Classic White T-Shirt",
        price: 29.99,
        images: ["/images/tshirt1.jpg"],
        slug: "classic-white-tshirt",
      },
    },
  },
  {
    id: "cart-item-2",
    cartId: "cart-1",
    variantId: "variant-2",
    quantity: 1,
    variant: {
      id: "variant-2",
      productId: "prod-2",
      size: "L",
      stock: 5,
      product: {
        id: "prod-2",
        title: "Premium Hoodie",
        price: 79.99,
        images: ["/images/hoodie1.jpg"],
        slug: "premium-hoodie",
      },
    },
  },
  {
    id: "cart-item-3",
    cartId: "cart-1",
    variantId: "variant-3",
    quantity: 3,
    variant: {
      id: "variant-3",
      productId: "prod-3",
      size: "S",
      stock: 8,
      product: {
        id: "prod-3",
        title: "Winter Jacket",
        price: 149.99,
        images: ["/images/jacket1.jpg"],
        slug: "winter-jacket",
      },
    },
  },
];

const mockCart = {
  id: "cart-1",
  userId: "user-1",
  items: mockCartItems,
  createdAt: new Date("2024-01-10"),
  updatedAt: new Date("2024-01-30"),
};

describe("Client Cart Actions", () => {
  beforeEach(() => {
    mockReset(prisma);
  });

  describe("fetchCartItems works", () => {
    it("should return cart items", async () => {
      prisma.cart.findUnique.mockResolvedValue({
        items: mockCartItems,
      });

      const result = await fetchCartItems("user-1");

      expect(result.data).toEqual(mockCartItems);
      expect(prisma.cart.findUnique).toHaveBeenCalledTimes(1);
      expect(prisma.cart.findUnique).toHaveBeenCalledWith({
        where: { userId: "user-1" },
        include: {
          items: {
            include: {
              variant: {
                include: {
                  product: {
                    select: {
                      id: true,
                      title: true,
                      price: true,
                      images: true,
                      slug: true,
                    },
                  },
                },
              },
            },
          },
        },
      });
    });
  });

  describe("fetchCartItem fails with no userId", () => {
    it("should return empty array", async () => {
      const result = await fetchCartItems(null);

      expect(result.success).toBe(true);
      expect(result.data).toEqual([]);
    });
  });

  describe("get or creates cart", () => {
    it("get cart if it exists", async () => {
      prisma.cart.upsert.mockResolvedValue(mockCart);

      const result = await getOrCreateCart("user-1");

      expect(result).toEqual(mockCart);
      expect(prisma.cart.upsert).toHaveBeenCalledTimes(1);
      expect(prisma.cart.upsert).toHaveBeenCalledWith({
        where: { userId: "user-1" },
        create: { userId: "user-1" },
        update: {},
      });
    });

    it("create cart if it doesn't exist", async () => {
      const newCart = {
        id: "cart-2",
        userId: "user-2",
        items: [],
        createdAt: new Date("2024-01-30"),
        updatedAt: new Date("2024-01-30"),
      };

      prisma.cart.upsert.mockResolvedValue(newCart);

      const result = await getOrCreateCart("user-2");

      expect(result).toEqual(newCart);
      expect(prisma.cart.upsert).toHaveBeenCalledTimes(1);
      expect(prisma.cart.upsert).toHaveBeenCalledWith({
        where: { userId: "user-2" },
        create: { userId: "user-2" },
        update: {},
      });
    });
  });

  describe("add to cart works", () => {
    it("should add item to cart if it doesn't exist", async () => {
      prisma.cartItem.findUnique.mockResolvedValue(null);
      prisma.cartItem.create.mockResolvedValue(mockCartItems[0]);
      const result = await addToCart("cart-1", "variant-1", "user-1");

      expect(result.success).toEqual(true);
      expect(prisma.cartItem.create).toHaveBeenCalledTimes(1);
      expect(prisma.cartItem.create).toHaveBeenCalledWith({
        data: {
          cartId: "cart-1",
          variantId: "variant-1",
        },
      });
    });

    it("should add item to cart if it exists", async () => {
      prisma.cartItem.findUnique.mockResolvedValue(mockCartItems[0]);
      prisma.productVariant.findUnique.mockResolvedValue(mockVariant);
      prisma.cartItem.update.mockResolvedValue({
        ...mockCartItems[0],
        quantity: 3,
      });
      const result = await addToCart("cart-1", "variant-1", "user-1");

      expect(result).toEqual({
        success: true,
        data: { ...mockCartItems[0], quantity: 3 },
      });
      expect(prisma.cartItem.update).toHaveBeenCalledTimes(1);
      expect(prisma.cartItem.update).toHaveBeenCalledWith({
        where: { id: "cart-item-1" },
        data: {
          quantity: 3,
        },
      });
    });
  });
});
