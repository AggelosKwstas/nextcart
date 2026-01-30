"use server";

import { prisma } from "@/lib/prisma";
import { updateTag, unstable_cache } from "next/cache";

export async function getOrCreateCart(userId) {
  try {
    return prisma.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to get or create cart",
    };
  }
}

export async function addToCart(cartId, variantId, userId) {
  try {
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_variantId: { cartId, variantId },
      },
    });

    if (existingItem) {
      const variant = await prisma.productVariant.findUnique({
        where: { id: variantId },
      });

      if (!variant) {
        return {
          success: false,
          error: "Variant not found",
        };
      }

      if (variant.stock < existingItem.quantity + 1) {
        return {
          success: false,
          error: "Not enough stock",
        };
      }

      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + 1 },
      });
      updateTag(`cart-items-${userId}`);

      return { success: true, data: updatedItem };
    }

    const createdItem = await prisma.cartItem.create({
      data: { cartId, variantId },
    });

    updateTag(`cart-items-${userId}`);

    return { success: true, data: createdItem };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to add to cart",
    };
  }
}

export async function fetchCartItems(userId) {
  try {
    if (!userId) {
      return { success: true, data: [] };
    }

    const getCachedCartItems = unstable_cache(
      async () => {
        const cart = await prisma.cart.findUnique({
          where: { userId },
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

        return cart?.items || [];
      },
      ["cart-items", userId],
      { revalidate: 30, tags: ["cart-items", `cart-items-${userId}`] },
    );

    const items = await getCachedCartItems();
    return { success: true, data: items };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to fetch cart items",
    };
  }
}

export async function removeFromCart(cartItemId, userId) {
  try {
    const deletedItem = await prisma.cartItem.delete({
      where: { id: cartItemId },
    });
    updateTag(`cart-items-${userId}`);
    return { success: true, data: deletedItem };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to remove from cart",
    };
  }
}

export async function mapProductCategoryId(categoryId) {
  try {
    if (!categoryId) {
      return { success: false, error: "Category ID is required" };
    }

    const getCachedProductCategory = unstable_cache(
      async () => {
        const parentId = await prisma.category.findUnique({
          where: { id: categoryId },
          select: {
            parentId: true,
          },
        });
        const productCategory = await prisma.category.findUnique({
          where: { id: parentId.parentId },
          select: {
            name: true,
          },
        });
        return productCategory;
      },
      ["product-category", categoryId],
      {
        revalidate: 30,
        tags: ["product-category", `product-category-${categoryId}`],
      },
    );

    const productCategory = await getCachedProductCategory();
    return { success: true, data: productCategory };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to fetch product",
    };
  }
}
