"use client";

import { useTableLoading } from "@/features/admin/catalog/products/context/table-loader";
import ProductTableSearch from "@/features/admin/catalog/products/components/product-table-header/product-table-search";
import ProductTableFilters from "@/features/admin/catalog/products/components/product-table-header/product-table-filters";
import ProductTableSort from "@/features/admin/catalog/products/components/product-table-header/product-table-sort";
import { useProductFilters } from "@/features/admin/catalog/products/hooks/use-product-filters";
import CreateProduct from "@/features/admin/catalog/products/components/create-product/create-product";

export default function ProductTableHeader({ totalItems, brands, categories }) {
  const { isPending, startTransition } = useTableLoading();

  const { query, setQuery, filters, handleFilterChange, handleSortChange } =
    useProductFilters({ startTransition });

  return (
    <div className="flex items-center justify-between">
      <ProductTableSearch
        query={query}
        setQuery={setQuery}
        isPending={isPending}
        totalItems={totalItems}
      />
      <div className="flex items-center gap-2">
        <CreateProduct brands={brands} categories={categories} />

        <ProductTableFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          brands={brands}
        />
        <ProductTableSort
          sortValue={filters.sort}
          onSortChange={handleSortChange}
        />
      </div>
    </div>
  );
}
