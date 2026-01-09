"use server";

import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import { BrandSchema } from "@/features/catalog/brands/schema/brand-schema";

export async function deleteBrandById(id) {
  try {
    const brand = await prisma.brand.delete({
      where: {
        id,
      },
    });
    updateTag("brands");
    return { success: true, data: brand };
  } catch (error) {
    return { success: false, error: error };
  }
}

export async function createBrand(data) {
  try {
    const validatedData = BrandSchema.safeParse(data);
    if (!validatedData.success) {
      return { success: false, error: validatedData.error };
    }

    const brand = await prisma.brand.create({
      data: {
        name: validatedData.data.name,
        logo: validatedData.data.logo,
      },
    });
    updateTag("brands");
    return { success: true, data: brand };
  } catch (error) {
    return { success: false, error: error };
  }
}
