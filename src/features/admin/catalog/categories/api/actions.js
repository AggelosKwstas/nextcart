"use server";

import { withAdminAuth } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import {
  CreateCategorySchema,
  UpdateCategorySchema,
} from "@/features/admin/catalog/categories/schema/category-schema";

export const deleteCategoryById = withAdminAuth(async (id) => {
  try {
    const category = await prisma.category.delete({
      where: {
        id,
      },
    });
    updateTag("categories");
    return { success: true, data: category };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to delete category",
    };
  }
});

export const createCategory = withAdminAuth(async (data) => {
  try {
    const validatedData = CreateCategorySchema.safeParse(data);
    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.flatten().fieldErrors,
      };
    }

    const category = await prisma.category.create({
      data: {
        name: validatedData.data.name,
        slug: validatedData.data.slug,
        parentId: validatedData.data.parentId,
        image: validatedData.data.image,
      },
    });
    updateTag("categories");
    return { success: true, data: category };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to create category",
    };
  }
});

export const updateCategory = withAdminAuth(async (data) => {
  try {
    const validatedData = UpdateCategorySchema.safeParse(data);
    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.flatten().fieldErrors,
      };
    }

    const category = await prisma.category.update({
      where: {
        id: validatedData.data.id,
      },
      data: {
        name: validatedData.data.name,
        slug: validatedData.data.slug,
        parentId: validatedData.data.parentId,
        image: validatedData.data.image,
      },
    });
    updateTag("categories");
    return { success: true, data: category };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to update category",
    };
  }
});

export const getAllCategories = withAdminAuth(async () => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return categories;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
});
