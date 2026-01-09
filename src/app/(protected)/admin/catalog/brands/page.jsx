import BrandTableHeader from "@/features/catalog/brands/components/brand-table-header";
import BrandTableLoader from "@/features/catalog/brands/components/brand-table-loader";
import { BrandLoading } from "@/features/catalog/brands/components/brand-loading";
import { Suspense } from "react";

export default async function BrandsPage({ searchParams }) {
  const { query = "", sort = "newest" } = await searchParams;

  return (
    <div className="container mx-auto space-y-4">
      <BrandTableHeader />
      <div className="relative min-h-[400px]">
        <Suspense key={query + sort} fallback={<BrandLoading />}>
          <BrandTableLoader query={query} sort={sort} />
        </Suspense>
      </div>
    </div>
  );
}
