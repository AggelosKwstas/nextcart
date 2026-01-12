import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import ProductTable from "@/features/catalog/products/components/product-table";
import ProductFooter from "@/features/catalog/products/components/product-table-footer";
import ProductTableHeader from "@/features/catalog/products/components/product-table-header";
import {
  getProductsCached,
  getProductCountCached,
  getAllBrands,
} from "@/features/catalog/products/api/queries";
import TableLoader from "@/features/catalog/products/context/table-loader";
import { getAllCategoriesCached } from "@/features/catalog/categories";

export default async function ProductsPage({ searchParams }) {
  const {
    query = "",
    sort = "newest",
    status = null,
    inventory = null,
    brand = null,
    size = null,
    page = "1",
  } = await searchParams;

  const currentPage = Number(page);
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
      getAllCategoriesCached(),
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
