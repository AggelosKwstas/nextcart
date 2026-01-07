"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import { useTableLoading } from "@/features/catalog/products/context/table-loader";
import ProductTableSearch from "@/features/catalog/products/components/product-table-header/product-table-search";
import ProductTableFilters from "@/features/catalog/products/components/product-table-header/product-table-filters";
import ProductTableSort from "@/features/catalog/products/components/product-table-header/product-table-sort";
import { useProductFilters } from "@/features/catalog/products/hooks/use-product-filters";
import AppModal from "@/components/app-modal";
import CreateProductForm from "@/features/catalog/products/components/create-product/create-product-form";
import { createProduct } from "@/features/catalog/products/api/actions";

export default function ProductTableHeader({ totalItems, brands }) {
  const { isPending, startTransition } = useTableLoading();
  const [isAddingProduct, startAddTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { query, setQuery, filters, handleFilterChange, handleSortChange } =
    useProductFilters({ startTransition });

  const addProduct = (e) => {
    e.preventDefault();
    startAddTransition(async () => {
      await createProduct();
      setIsModalOpen(false);
    });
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
        <AppModal
          trigger={
            <Button>
              <FilePlus />
              Add Product
            </Button>
          }
          title="Add Product"
          description="Add a new product to the catalog"
          onSubmit={addProduct}
          submitText="Add Product"
          cancelText="Cancel"
          isSubmitLoading={isAddingProduct}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
        >
          <CreateProductForm />
        </AppModal>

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
