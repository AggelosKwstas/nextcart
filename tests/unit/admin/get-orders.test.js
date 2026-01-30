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
  getOrdersCached,
  getOrderCountCached,
} from "@/features/admin/orders/api/queries";

const mockOrders = [
  {
    id: "ord-1",
    userId: "user-1",
    addressId: "addr-1",
    total: 19.99,
    status: "PENDING",
    createdAt: new Date(),
    updatedAt: new Date(),
    items: [],
    user: { id: "user-1", name: "User 1", email: "aggelos@example.com" },
  },
  {
    id: "ord-2",
    userId: "user-2",
    addressId: "addr-2",
    total: 29.99,
    status: "PAID",
    createdAt: new Date(),
    updatedAt: new Date(),
    items: [],
    user: { id: "user-2", name: "User 2", email: "user2@example.com" },
  },
  {
    id: "ord-3",
    userId: "user-3",
    addressId: "addr-3",
    total: 39.99,
    status: "CANCELED",
    createdAt: new Date(),
    updatedAt: new Date(),
    items: [],
    user: { id: "user-3", name: "User 3", email: "user3@example.com" },
  },
];

const defaultColumnInput = { id: "", email: "" };
const defaultSort = "newest";
const defaultFilters = {
  status: [],
  fromDate: "",
  toDate: "",
  minPrice: 0,
  maxPrice: 1000,
};
const defaultSkip = 0;
const defaultTake = 10;

const expectedInclude = {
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
};

describe("Order Actions", () => {
  beforeEach(() => {
    mockReset(prisma);
  });

  describe("getOrdersCached", () => {
    it("should return orders with default params", async () => {
      prisma.order.findMany.mockResolvedValue(mockOrders);

      const result = await getOrdersCached(
        defaultColumnInput,
        defaultSort,
        defaultFilters,
        defaultSkip,
        defaultTake,
      );

      expect(result).toEqual(mockOrders);
      expect(prisma.order.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.order.findMany).toHaveBeenCalledWith({
        where: {
          AND: [
            {
              total: {
                gte: 0,
                lte: 1000,
              },
            },
          ],
        },
        include: expectedInclude,
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 10,
      });
    });

    it("should return orders with email query", async () => {
      const testOrders = mockOrders.filter((o) =>
        o.user.email.toLowerCase().includes("aggelos"),
      );
      prisma.order.findMany.mockResolvedValue(testOrders);

      const columnInputWithEmail = { ...defaultColumnInput, email: "aggelos" };

      const result = await getOrdersCached(
        columnInputWithEmail,
        defaultSort,
        defaultFilters,
        defaultSkip,
        defaultTake,
      );

      expect(result).toEqual(testOrders);
      expect(prisma.order.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.order.findMany).toHaveBeenCalledWith({
        where: {
          AND: [
            {
              user: {
                email: {
                  contains: "aggelos",
                  mode: "insensitive",
                },
              },
            },
            {
              total: {
                gte: 0,
                lte: 1000,
              },
            },
          ],
        },
        include: expectedInclude,
        orderBy: { createdAt: "desc" },
        skip: 0,
        take: 10,
      });
    });
  });

  describe("getOrderCountCached", () => {
    it("should return order count with default params", async () => {
      prisma.order.count.mockResolvedValue(mockOrders.length);

      const result = await getOrderCountCached(
        defaultColumnInput,
        defaultFilters,
      );

      expect(result).toEqual(mockOrders.length);
      expect(prisma.order.count).toHaveBeenCalledTimes(1);
      expect(prisma.order.count).toHaveBeenCalledWith({
        where: {
          AND: [
            {
              total: {
                gte: 0,
                lte: 1000,
              },
            },
          ],
        },
      });
    });
  });
});
