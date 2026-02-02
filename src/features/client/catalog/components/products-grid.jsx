"use client";

import ProductCard from "./product-card";
import AppEmpty from "@/features/client/catalog/components/app-empty";
import { Package } from "lucide-react";
import { useState, useEffect, useCallback, useTransition, useRef } from "react";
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
  const { ref, inView } = useInView({
    skip: products.length >= totalProducts,
  });
  const [isPending, startTransition] = useTransition();
  const isFetching = useRef(false);

  const fetchMoreProducts = useCallback(async () => {
    if (isFetching.current) return;
    isFetching.current = true;

    const nextPage = currentPage + 1;

    const fetchedProducts = await loadMoreProducts(
      categoryIds,
      filters,
      nextPage,
      20,
    );

    setProducts((prev) => [...prev, ...fetchedProducts]);
    setCurrentPage(nextPage);
    isFetching.current = false;
  }, [currentPage, categoryIds, filters]);

  useEffect(() => {
    if (inView && totalProducts > products.length) {
      startTransition(fetchMoreProducts);
    }
  }, [inView, products.length, totalProducts, fetchMoreProducts]);

  if (!products || products.length === 0) {
    return (
      <div data-testid="empty-products-state">
        <AppEmpty
          icon={Package}
          title="No Products Found"
          description="There are no products in this category yet."
          buttonText="Browse Catalog"
          buttonLink="/client/catalog"
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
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
