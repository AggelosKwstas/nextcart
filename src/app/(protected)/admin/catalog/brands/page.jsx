import BrandTableHeader from "@/features/catalog/brands/components/brand-table-header";
import BrandTableLoader from "@/features/catalog/brands/components/brand-table-loader";
import { BrandLoading } from "@/features/catalog/brands/components/brand-loading";
import { Suspense } from "react";
import { DEFAULT_SEARCH_PARAMS } from "@/features/catalog/brands/contant";

export default async function BrandsPage({ searchParams }) {
  const FilteredSearchParams = {
    ...DEFAULT_SEARCH_PARAMS,
    ...(await searchParams),
  };

  return (
    <div className="container mx-auto space-y-4">
      <BrandTableHeader />
      <div className="relative min-h-[400px]">
        <Suspense
          key={
            FilteredSearchParams.query +
            FilteredSearchParams.sort +
            FilteredSearchParams.page
          }
          fallback={<BrandLoading />}
        >
          <BrandTableLoader
            query={FilteredSearchParams.query}
            sort={FilteredSearchParams.sort}
            page={FilteredSearchParams.page}
          />
        </Suspense>
      </div>
    </div>
  );
}
