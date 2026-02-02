"use client";

import Link from "next/link";
import Image from "next/image";
import { useCategoryContext } from "@/features/client/catalog/context/category-context";

export default function CategoryGrid() {
  const { clientCategories } = useCategoryContext();

  const parentCategories = clientCategories.filter((cat) => !cat.parentId);

  return (
    <div className="py-8">
      <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {parentCategories.map((category) => (
          <Link
            key={category.id}
            href={`/client/catalog/${category.slug}`}
            className="group"
            data-testid="category-card"
          >
            <div className="border border-border rounded-xl p-2 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/10 bg-card/50 backdrop-blur-sm flex items-center gap-5">
              <div className="shrink-0 w-32 h-32 flex items-center justify-center">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full rounded-lg bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <span className="text-3xl">📦</span>
                  </div>
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                {category.children?.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.children.length} subcategories
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
