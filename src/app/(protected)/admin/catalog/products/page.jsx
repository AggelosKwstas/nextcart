import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import ProductTable from "@/features/catalog/products/components/product-table";
import ProductFooter from "@/features/catalog/products/components/product-table-footer";
import ProductTableHeader from "@/features/catalog/products/components/product-table-header";
import {
  getProductsCached,
  getProductCountCached,
} from "@/features/catalog/products/api/queries";
import TableLoader from "@/features/catalog/products/context/table-loader";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.query || "";
  const sort = params?.sort || "newest";
  const currentPage = Number(params?.page) || 1;
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [products, totalItemCount] = await Promise.all([
    getProductsCached({
      query,
      sort,
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
    getProductCountCached({ query }),
  ]);

  const totalPages = Math.ceil(totalItemCount / pageSize);

  return (
    <div className="container mx-auto space-y-4">
      <TableLoader>
        <ProductTableHeader totalItems={totalItemCount} />
        <div className="border rounded-md mt-4">
          <ProductTable products={products} />
          <ProductFooter currentPage={currentPage} totalPages={totalPages} />
        </div>
      </TableLoader>
    </div>
  );
}
