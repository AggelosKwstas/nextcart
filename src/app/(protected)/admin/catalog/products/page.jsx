import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import ProductTable from "@/features/catalog/products/components/product-table";
import ProductFooter from "@/features/catalog/products/components/product-table-footer";
import ProductTableHeader from "@/features/catalog/products/components/product-table-header";
import {
  getProductsCached,
  getProductCountCached,
} from "@/features/catalog/products/api/queries";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.query || "";
  const currentPage = Number(params?.page) || 1;
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [products, totalItemCount] = await Promise.all([
    getProductsCached({
      query,
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
    getProductCountCached({ query }),
  ]);

  const totalPages = Math.ceil(totalItemCount / pageSize);

  return (
    <div className="container mx-auto space-y-4">
      <ProductTableHeader totalItems={totalItemCount} />
      <div className="border rounded-md">
        <ProductTable products={products} />
        <ProductFooter currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
