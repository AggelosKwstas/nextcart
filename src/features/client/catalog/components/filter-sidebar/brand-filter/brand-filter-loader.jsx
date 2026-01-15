import { getAllFilterBrands } from "@/features/client/catalog/api/queries";
import BrandFilterGrid from "./brand-filter-grid";

export default async function BrandFilterLoader() {
  const brands = await getAllFilterBrands();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-sm">Brands</h3>
      <BrandFilterGrid brands={brands} />
    </div>
  );
}
