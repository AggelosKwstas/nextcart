"use server";

import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

export async function createProduct(data) {
  try {
    const product = await prisma.product.create({
      data: {
        title: data.title,
        description: data.description || "",
        price: data.price,
        brand: data.brand,
        category: data.category,
        gender: data.gender,
        color: data.color,
        images: data.images.filter((img) => img.trim() !== ""),
        isArchived: false,
        variants: {
          create: data.variants.map((variant) => ({
            size: variant.size,
            stock: variant.stock,
            sku: variant.sku,
          })),
        },
      },
      include: { variants: true },
    });

    revalidateTag("products");
    return { success: true, data: product };
  } catch (error) {
    return { success: false, error };
  }
}
