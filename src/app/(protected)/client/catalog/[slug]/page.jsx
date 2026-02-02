import {
  getCategoryWithChildren,
  getFilteredProducts,
} from "@/features/client/catalog/api/queries";
import ProductsGrid from "@/features/client/catalog/components/products-grid";
import { notFound } from "next/navigation";
import FilterSidebar from "@/features/client/catalog/components/filter-sidebar/filter-sidebar";
import SortProducts from "@/features/client/catalog/components/sort-products";

export default async function ClientCatalogSlugPage({ params, searchParams }) {
  const { slug } = await params;
  const filters = await searchParams;

  const category = await getCategoryWithChildren(slug);

  if (!category) {
    notFound();
  }

  const childCategoryIds = category.children.map((c) => c.id);
  const { products, total } = await getFilteredProducts(
    childCategoryIds,
    filters,
  );

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center">
        <div className="mb-6 flex flex-col gap-2">
          <h1
            className="text-3xl font-bold text-foreground"
            data-testid="category-title"
          >
            {category.name}
          </h1>
          <p className="text-muted-foreground">
            {total} products found in this category
          </p>
        </div>
        <SortProducts />
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:sticky lg:top-[110px] lg:self-start w-full lg:w-64 shrink-0 p-4 bg-card rounded-lg border border-border">
          <FilterSidebar categories={category.children} />
        </aside>
        <div className="flex-1 min-w-0">
          <ProductsGrid
            key={JSON.stringify(filters)}
            initialProducts={products}
            totalProducts={total}
            categoryIds={childCategoryIds}
            filters={filters}
          />
        </div>
      </div>
    </div>
  );
}
