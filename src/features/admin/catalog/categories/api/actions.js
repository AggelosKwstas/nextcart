"use server";

import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";
import {
  CreateCategorySchema,
  UpdateCategorySchema,
} from "@/features/admin/catalog/categories/schema/category-schema";

export async function deleteCategoryById(id) {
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
}

export async function createCategory(data) {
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
}

export async function updateCategory(data) {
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
}

export async function getAllCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return categories;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}
