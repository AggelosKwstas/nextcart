"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import { useTableLoading } from "@/features/catalog/products/context/table-loader";
import ProductTableSearch from "@/features/catalog/products/components/product-table-header/product-table-search";
import ProductTableFilters from "@/features/catalog/products/components/product-table-header/product-table-filters";
import ProductTableSort from "@/features/catalog/products/components/product-table-header/product-table-sort";
import { useProductFilters } from "@/features/catalog/products/hooks/use-product-filters";

export default function ProductTableHeader({ totalItems, brands }) {
  const { isPending, startTransition } = useTableLoading();
  const [mounted, setMounted] = React.useState(false);

  const { query, setQuery, filters, handleFilterChange, handleSortChange } =
    useProductFilters({ startTransition });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const addProduct = () => {
    console.log("Add product clicked", filters);
  };

  return (
    <div className="flex items-center justify-between">
      <ProductTableSearch
        query={query}
        setQuery={setQuery}
        isPending={isPending}
        totalItems={totalItems}
      />
      <div className="flex items-center gap-2">
        <Button onClick={addProduct}>
          <FilePlus />
          Add Product
        </Button>

        {mounted && (
          <>
            <ProductTableFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              brands={brands}
            />
            <ProductTableSort
              sortValue={filters.sort}
              onSortChange={handleSortChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
