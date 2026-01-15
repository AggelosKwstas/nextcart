import { getCategoryWithProducts } from "@/features/client/catalog/api/queries";
import ProductsGrid from "@/features/client/catalog/components/products-grid";
import { notFound } from "next/navigation";
import FilterSidebar from "@/features/client/catalog/components/filter-sidebar/filter-sidebar";
import { DEFAULT_CLIENT_CATALOG_SEARCH_PARAMS } from "@/features/client/catalog/contant";

export default async function ClientCatalogSlugPage({ params, searchParams }) {
  const { slug } = await params;
  const FilteredSearchParams = {
    ...DEFAULT_CLIENT_CATALOG_SEARCH_PARAMS,
    ...(await searchParams),
  };
  const category = await getCategoryWithProducts(slug, FilteredSearchParams);

  if (!category) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">{category.name}</h1>
        <p className="text-muted-foreground mt-2">
          {category.childProducts?.length || 0} products found
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:sticky lg:top-[110px] lg:self-start w-full lg:w-64 shrink-0 p-4 bg-card rounded-lg border border-border">
          <FilterSidebar categories={category.children} />
        </aside>
        <div className="flex-1 min-w-0">
          <ProductsGrid products={category.childProducts} />
        </div>
      </div>
    </div>
  );
}
