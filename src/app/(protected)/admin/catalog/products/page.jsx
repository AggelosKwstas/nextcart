import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import ProductTable from "@/features/catalog/products/components/product-table";
import ProductFooter from "@/features/catalog/products/components/product-table-footer";
import ProductTableHeader from "@/features/catalog/products/components/product-table-header";
import {
  getProductsCached,
  getProductCountCached,
  getAllBrands,
  getAllCategories,
} from "@/features/catalog/products/api/queries";
import TableLoader from "@/features/catalog/products/context/table-loader";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.query || "";
  const sort = params?.sort || "newest";
  const status = params?.status || null;
  const inventory = params?.inventory || null;
  const brand = params?.brand || null;
  const size = params?.size || null;
  const currentPage = Number(params?.page) || 1;
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [products, totalItemCount, allBrands, allCategories] =
    await Promise.all([
      getProductsCached({
        query,
        sort,
        status,
        inventory,
        brand,
        size,
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
      }),
      getProductCountCached({ query, status, inventory, brand, size }),
      getAllBrands(),
      getAllCategories(),
    ]);

  const brands = allBrands;
  const categories = allCategories;
  const totalPages = Math.ceil(totalItemCount / pageSize);

  return (
    <div className="container mx-auto space-y-4">
      <TableLoader>
        <ProductTableHeader
          totalItems={totalItemCount}
          brands={brands}
          categories={categories}
        />
        <div className="border rounded-md mt-4">
          <ProductTable
            products={products}
            categories={categories}
            brands={brands}
          />
          <ProductFooter currentPage={currentPage} totalPages={totalPages} />
        </div>
      </TableLoader>
    </div>
  );
}
