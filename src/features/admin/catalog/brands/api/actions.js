"use server";

import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import {
  CreateBrandSchema,
  UpdateBrandSchema,
} from "@/features/admin/catalog/brands/schema/brand-schema";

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
    return { success: false, error: error.message || "Failed to delete brand" };
  }
}

export async function createBrand(data) {
  try {
    const validatedData = CreateBrandSchema.safeParse(data);
    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.flatten().fieldErrors,
      };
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
    return { success: false, error: error.message || "Failed to create brand" };
  }
}

export async function updateBrand(data) {
  try {
    const validatedData = UpdateBrandSchema.safeParse(data);
    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.flatten().fieldErrors,
      };
    }

    const brand = await prisma.brand.update({
      where: {
        id: validatedData.data.id,
      },
      data: {
        name: validatedData.data.name,
        logo: validatedData.data.logo,
      },
    });
    updateTag("brands");
    return { success: true, data: brand };
  } catch (error) {
    return { success: false, error: error.message || "Failed to update brand" };
  }
}
