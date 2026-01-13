"use client";

import Link from "next/link";
import { useCategoryContext } from "@/features/client/catalog/context/category-context";

export default function CategoryGrid() {
  const { clientCategories } = useCategoryContext();

  const parentCategories = clientCategories.filter((cat) => !cat.parentId);

  console.log("debug: ");
  console.log(clientCategories);

  return (
    <div className="py-8">
      <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {parentCategories.map((category) => (
          <Link
            key={category.id}
            href={`/client/catalog/${category.slug}`}
            className="group"
          >
            <div className="border rounded-lg p-6 text-center transition-all duration-200 hover:border-primary hover:shadow-md bg-card min-h-[100px]">
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              {category.children?.length > 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  {category.children.length} subcategories
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
