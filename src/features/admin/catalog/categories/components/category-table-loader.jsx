import {
  getCategoriesCached,
  getCategoryCountCached,
} from "@/features/admin/catalog/categories/api/queries";
import { CategoryProvider } from "@/features/admin/catalog/categories/context/category-context";
import CategoryTable from "./category-table";
import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import CategoryTableFooter from "@/features/admin/catalog/categories/components/category-table-footer";

export default async function CategoryTableLoader({ query, sort, page }) {
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [categories, categoryCount] = await Promise.all([
    getCategoriesCached({
      query,
      sort,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    getCategoryCountCached({ query }),
  ]);

  return (
    <CategoryProvider initialCategories={categories}>
      <div className="border rounded-md mt-4">
        <CategoryTable />
        <CategoryTableFooter totalPages={Math.ceil(categoryCount / pageSize)} />
      </div>
    </CategoryProvider>
  );
}
