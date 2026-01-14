import ProductCard from "./product-card";
import AppEmpty from "@/features/client/catalog/components/app-empty";
import { Package } from "lucide-react";

export default function ProductsGrid({ products, categorySlug }) {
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
        <ProductCard
          key={product.id}
          product={product}
          categorySlug={categorySlug}
        />
      ))}
    </div>
  );
}
