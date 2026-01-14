"use server";

import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import { CreateProductSchema } from "../components/create-product/create-product-schema";

export const createProduct = withAdminAuth(async (data) => {
  const validatedData = CreateProductSchema.safeParse(data);

  if (!validatedData.success) {
    return { success: false, error: validatedData.error.flatten().fieldErrors };
  }

  try {
    const product = await prisma.product.create({
      data: {
        title: validatedData.data.title,
        slug: validatedData.data.slug,
        description: validatedData.data.description || "",
        price: validatedData.data.price,
        brandId: validatedData.data.brandId,
        categoryId: validatedData.data.categoryId,
        gender: validatedData.data.gender,
        color: validatedData.data.color,
        images: validatedData.data.images.filter((img) => img.trim() !== ""),
        isArchived: false,
        variants: {
          create: validatedData.data.variants.map((variant) => ({
            size: variant.size,
            stock: variant.stock,
            sku: variant.sku,
          })),
        },
      },
      include: { variants: true },
    });

    updateTag("products");
    return { success: true, data: product };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to create product",
    };
  }
});

export const updateProduct = withAdminAuth(async (id, data) => {
  const validatedData = CreateProductSchema.safeParse(data);

  if (!validatedData.success) {
    return { success: false, error: validatedData.error.flatten().fieldErrors };
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        title: validatedData.data.title,
        slug: validatedData.data.slug,
        description: validatedData.data.description || "",
        price: validatedData.data.price,
        brandId: validatedData.data.brandId,
        categoryId: validatedData.data.categoryId,
        gender: validatedData.data.gender,
        color: validatedData.data.color,
        images: validatedData.data.images.filter((img) => img.trim() !== ""),
        variants: {
          deleteMany: {},
          create: validatedData.data.variants.map((variant) => ({
            size: variant.size,
            stock: variant.stock,
            sku: variant.sku,
          })),
        },
      },
      include: { variants: true },
    });

    updateTag("products");
    return { success: true, data: product };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to update product",
    };
  }
});

export const deleteProduct = withAdminAuth(async (id) => {
  try {
    await prisma.product.delete({ where: { id } });
    updateTag("products");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to delete product",
    };
  }
});
