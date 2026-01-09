import { getBrandsCached } from "@/features/catalog/brands/api/queries";
import { BrandProvider } from "@/features/catalog/brands/context/brand-context";
import BrandTable from "./brand-table";

export default async function BrandTableLoader({ query, sort }) {
  const brands = await getBrandsCached({ query, sort });

  return (
    <BrandProvider initialBrands={brands}>
      <div className="border rounded-md mt-4">
        <BrandTable />
      </div>
    </BrandProvider>
  );
}
