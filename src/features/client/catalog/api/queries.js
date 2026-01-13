import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export async function getClientProductsCached() {
  return unstable_cache(
    async () => {
      return prisma.product.findMany({
        include: { variants: true },
      });
    },
    ["client-products"],
    { revalidate: 60, tags: ["client-products"] }
  )();
}

export async function getClientCategoriesCached() {
  return unstable_cache(
    async () => {
      return prisma.category.findMany({
        include: { children: true },
      });
    },
    ["client-categories"],
    { revalidate: 60, tags: ["client-categories"] }
  )();
}
