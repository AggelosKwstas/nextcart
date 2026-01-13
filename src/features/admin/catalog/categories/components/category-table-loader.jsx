import {
  getCategoriesCached,
  getCategoryCountCached,
  getAllCategoriesCached,
} from "@/features/admin/catalog/categories/api/queries";
import CategoryTable from "./category-table";
import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import CategoryTableFooter from "@/features/admin/catalog/categories/components/category-table-footer";
import CategoryContextUpdater from "./category-context-updater";

export default async function CategoryTableLoader({ query, sort, page }) {
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [categories, categoryCount, allCategories] = await Promise.all([
    getCategoriesCached({
      query,
      sort,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    getCategoryCountCached({ query }),
    getAllCategoriesCached(),
  ]);

  return (
    <>
      <CategoryContextUpdater
        categories={categories}
        allCategories={allCategories}
      />
      <div className="border rounded-md mt-4">
        <CategoryTable categories={categories} />
        <CategoryTableFooter totalPages={Math.ceil(categoryCount / pageSize)} />
      </div>
    </>
  );
}
