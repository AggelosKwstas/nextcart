import CategoryTableHeader from "@/features/catalog/categories/components/category-table-header";
import CategoryTableLoader from "@/features/catalog/categories/components/category-table-loader";
import { CategoryLoading } from "@/features/catalog/categories/components/category-loading";
import { Suspense } from "react";
import { DEFAULT_SEARCH_PARAMS } from "@/features/catalog/brands/contant";

export default async function CategoriesPage({ searchParams }) {
  const FilteredSearchParams = {
    ...DEFAULT_SEARCH_PARAMS,
    ...(await searchParams),
  };

  return (
    <div className="container mx-auto space-y-4">
      <CategoryTableHeader />
      <div className="relative min-h-[400px]">
        <Suspense
          key={
            FilteredSearchParams.query +
            FilteredSearchParams.sort +
            FilteredSearchParams.page
          }
          fallback={<CategoryLoading />}
        >
          <CategoryTableLoader
            query={FilteredSearchParams.query}
            sort={FilteredSearchParams.sort}
            page={FilteredSearchParams.page}
          />
        </Suspense>
      </div>
    </div>
  );
}
