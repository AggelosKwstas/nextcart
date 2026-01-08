import BrandTableSearch from "./brand-table-header/brand-table-search";

export default function BrandTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <BrandTableSearch />
      <div className="flex items-center gap-2">
        <span>Add Brand</span>
        <span>Filter Brands</span>
        <span>Sort Brands</span>
      </div>
    </div>
  );
}
