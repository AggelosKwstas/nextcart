"use client";
import { ProductCard } from "@/features/client/cart/components/product-card";
import { useOptimistic, useTransition } from "react";
import { toggleFavouriteAction } from "@/features/client/favourites/api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";
import AppEmpty from "@/features/client/catalog/components/app-empty";
import { Heart } from "lucide-react";

export default function FavoriteItems({ userId, initialProducts }) {
  const [optimisticProducts, setOptimisticProducts] =
    useOptimistic(initialProducts);
  const [, startTransition] = useTransition();

  const handleRemoveFromFavorite = async (productId) => {
    const removedProduct = optimisticProducts.find((p) => p.id === productId);

    startTransition(() => {
      setOptimisticProducts((prev) =>
        prev.filter((item) => item.id !== productId),
      );
    });

    const res = await toggleFavouriteAction(userId, productId);

    if (!res.success) {
      startTransition(() => {
        setOptimisticProducts((prev) => [...prev, removedProduct]);
      });
      toast.error(
        parseActionError(res.error, "Failed to remove from favorite"),
      );
      return;
    }

    toast.success("Removed from favorite");
  };

  if (!optimisticProducts?.length)
    return (
      <div className="flex items-center justify-center h-full">
        <AppEmpty
          icon={Heart}
          title="No favorites yet."
          description="Add some favorites to your list."
        />
      </div>
    );

  return (
    <div className="space-y-2 h-full">
      <div>
        <h1 className="text-2xl font-bold">My Favorites</h1>
        <p className="text-muted-foreground">View your favorite products.</p>
      </div>
      <div className="flex flex-col gap-2">
        {optimisticProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onRemove={() => handleRemoveFromFavorite(product.id)}
            isHoverLinkEnabled={true}
          />
        ))}
      </div>
    </div>
  );
}
