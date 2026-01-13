import { getClientCategoriesCached } from "@/features/client/catalog/api/queries";
import CategoryGrid from "@/features/client/catalog/components/category-grid";
import { CategoryProvider } from "@/features/client/catalog/context/category-context";

export default async function CategoryLoader() {
  const [clientCategories] = await Promise.all([getClientCategoriesCached()]);

  return (
    <CategoryProvider initialCategories={clientCategories}>
      <CategoryGrid />
    </CategoryProvider>
  );
}
