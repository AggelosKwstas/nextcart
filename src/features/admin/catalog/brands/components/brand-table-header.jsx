import BrandTableSearch from "./brand-table-header/brand-table-search";
import BrandTableSort from "./brand-table-header/brand-table-sort";
import CreateBrand from "@/features/admin/catalog/brands/components/brand-table-header/create-brand";

export default function BrandTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <BrandTableSearch />
      <div className="flex items-center gap-2">
        <CreateBrand />
        <BrandTableSort />
      </div>
    </div>
  );
}
