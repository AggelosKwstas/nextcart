import BrandTableSearch from "./brand-table-header/brand-table-search";
import BrandTableSort from "./brand-table-header/brand-table-sort";
import AddBrand from "@/features/catalog/brands/components/brand-table-header/add-brand";

export default function BrandTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <BrandTableSearch />
      <div className="flex items-center gap-2">
        <AddBrand />
        <BrandTableSort />
      </div>
    </div>
  );
}
