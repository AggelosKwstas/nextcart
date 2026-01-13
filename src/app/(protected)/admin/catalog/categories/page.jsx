import { CategoryTableHeader } from "@/features/admin/catalog/categories";
import { CategoryTableLoader } from "@/features/admin/catalog/categories";
import { CategoryLoading } from "@/features/admin/catalog/categories";
import { CategoryProvider } from "@/features/admin/catalog/categories/context/category-context";
import { Suspense } from "react";
import { DEFAULT_SEARCH_PARAMS } from "@/features/admin/catalog/brands/contant";

export default async function CategoriesPage({ searchParams }) {
  const FilteredSearchParams = {
    ...DEFAULT_SEARCH_PARAMS,
    ...(await searchParams),
  };

  return (
    <CategoryProvider>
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
    </CategoryProvider>
  );
}
