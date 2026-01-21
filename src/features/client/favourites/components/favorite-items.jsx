"use client";
import { ProductCard } from "@/features/client/cart/components/product-card";

export default function FavoriteItems({ products }) {
  if (!products?.length) return <p>No favorites yet.</p>;

  return (
    <div className="space-y-2">
      <div>
        <h1 className="text-2xl font-bold">My Favorites</h1>
        <p className="text-muted-foreground">View your favorite products.</p>
      </div>
      <div className="flex flex-col gap-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onRemove={() => console.log("item removed")}
            isPending={false}
          />
        ))}
      </div>
    </div>
  );
}
