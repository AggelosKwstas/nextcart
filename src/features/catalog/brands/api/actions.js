"use server";

import { prisma } from "@/lib/prisma";
import { updateTag, revalidatePath } from "next/cache";

export async function deleteBrandById(id) {
  try {
    const brand = await prisma.brand.delete({
      where: {
        id,
      },
    });
    updateTag("brands");
    revalidatePath("/admin/catalog/brands");
    return { success: true, data: brand };
  } catch (error) {
    return { success: false, error: error };
  }
}
