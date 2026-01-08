import BrandTableHeader from "@/features/catalog/brands/components/brand-table-header";
import BrandTableLoader from "@/features/catalog/brands/components/brand-table-loader";
import { BrandLoading } from "@/features/catalog/brands/components/brand-loading";
import { Suspense } from "react";

export default async function BrandsPage({ searchParams }) {
  const { query = "" } = await searchParams;

  return (
    <div className="container mx-auto space-y-4">
      <BrandTableHeader />
      <Suspense key={query} fallback={<BrandLoading />}>
        <BrandTableLoader query={query} />
      </Suspense>
    </div>
  );
}
