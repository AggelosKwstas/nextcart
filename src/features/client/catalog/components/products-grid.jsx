"use client";

import ProductCard from "./product-card";
import AppEmpty from "@/features/client/catalog/components/app-empty";
import { Package } from "lucide-react";
import { useState, useEffect, useCallback, useTransition } from "react";
import { loadMoreProducts } from "@/features/client/catalog/api/actions";
import { useInView } from "react-intersection-observer";
import { Spinner } from "@/components/ui/spinner";

export default function ProductsGrid({
  initialProducts,
  totalProducts,
  categoryIds,
  filters,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState(initialProducts);
  const { ref, inView } = useInView();
  const [isPending, startTransition] = useTransition();

  const fetchMoreProducts = useCallback(async () => {
    const nextPage = currentPage + 1;
    const fetchedProducts = await loadMoreProducts(
      categoryIds,
      filters,
      nextPage,
      20
    );
    setProducts((prevProducts) => [...prevProducts, ...fetchedProducts]);
    setCurrentPage(nextPage);
  }, [currentPage, categoryIds, filters]);

  useEffect(() => {
    if (inView && totalProducts > products.length && !isPending) {
      startTransition(() => {
        fetchMoreProducts();
      });
    }
  }, [inView, fetchMoreProducts, products.length, totalProducts, isPending]);

  if (!products || products.length === 0) {
    return (
      <AppEmpty
        icon={Package}
        title="No Products Found"
        description="There are no products in this category yet."
        buttonText="Browse Catalog"
        buttonLink="/client/catalog"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      <div ref={ref} />
      {isPending && (
        <div className="flex items-center justify-center">
          <Spinner className="size-8 text-primary" />
        </div>
      )}
    </div>
  );
}
