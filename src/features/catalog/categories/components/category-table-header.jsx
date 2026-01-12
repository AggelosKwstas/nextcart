import CategoryTableSearch from "./category-table-header/category-table-search";
import CategoryTableSort from "./category-table-header/category-table-sort";
// import CreateBrand from "@/features/catalog/brands/components/brand-table-header/create-brand";

export default function CategoryTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <CategoryTableSearch />
      <div className="flex items-center gap-2">
        {/* <CreateBrand /> */}
        <CategoryTableSort />
      </div>
    </div>
  );
}
