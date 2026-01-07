"use server";

import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

export async function createProduct() {
  const suffix = Math.floor(Math.random() * 10000);

  const product = await prisma.product.create({
    data: {
      title: `Test Nike Hoodie ${suffix}`,
      description: "A comfortable hoodie for everyday wear",
      price: 89.99,
      brand: "Nike",
      category: "Hoodies",
      gender: "Men",
      color: "Black",
      images: ["https://placehold.co/600x800/2a2a2a/ffffff?text=Shirts"],
      isArchived: false,
      variants: {
        create: [
          { size: "S", stock: 10, sku: `NK-HOODIE-BK-S-${suffix}` },
          { size: "M", stock: 25, sku: `NK-HOODIE-BK-M-${suffix}` },
          { size: "L", stock: 15, sku: `NK-HOODIE-BK-L-${suffix}` },
        ],
      },
    },
    include: { variants: true },
  });

  console.log("Created product:", product);
  revalidateTag("products");
  return product;
}
