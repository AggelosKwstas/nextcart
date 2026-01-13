import {
  getBrandsCached,
  getBrandCountCached,
} from "@/features/admin/catalog/brands/api/queries";
import { BrandProvider } from "@/features/admin/catalog/brands/context/brand-context";
import BrandTable from "./brand-table";
import { DEFAULT_PRODUCTS_PAGE_SIZE } from "@/constants/constants";
import BrandTableFooter from "./brand-table-footer";

export default async function BrandTableLoader({ query, sort, page }) {
  const pageSize = DEFAULT_PRODUCTS_PAGE_SIZE;

  const [brands, brandCount] = await Promise.all([
    getBrandsCached({
      query,
      sort,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    getBrandCountCached({ query }),
  ]);

  return (
    <BrandProvider initialBrands={brands}>
      <div className="border rounded-md mt-4">
        <BrandTable />
        <BrandTableFooter totalPages={Math.ceil(brandCount / pageSize)} />
      </div>
    </BrandProvider>
  );
}
