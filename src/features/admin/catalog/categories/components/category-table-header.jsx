import CategoryTableSearch from "./category-table-header/category-table-search";
import CategoryTableSort from "./category-table-header/category-table-sort";
import CreateCategory from "@/features/admin/catalog/categories/components/category-table-header/create-category";

export default function CategoryTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <CategoryTableSearch />
      <div className="flex items-center gap-2">
        <CreateCategory />
        <CategoryTableSort />
      </div>
    </div>
  );
}
