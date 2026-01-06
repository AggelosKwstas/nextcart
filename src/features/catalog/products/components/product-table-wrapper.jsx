import ProductTable from "./product-table";
import ProductFooter from "./product-table-footer";
import { getProductCountCached, getProductsCached } from "../api/queries";

export default async function ProductsTableWrapper({ page, pageSize }) {
  const [products, totalItemCount] = await Promise.all([
    getProductsCached({
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    getProductCountCached(),
  ]);

  return (
    <>
      <ProductTable products={products} />
      <ProductFooter
        currentPage={page}
        totalPages={Math.ceil(totalItemCount / pageSize)}
      />
    </>
  );
}
