"use client";

import { HeartCheckbox } from "./heart-toggle";
import { Separator } from "@/components/ui/separator";
import ProductSizes from "@/features/client/catalog/components/product-page/product-sizes";
import { Button } from "@/components/ui/button";
import ProductDescription from "./product-description";
import { ShoppingCart } from "lucide-react";
import { getOrCreateCart, addToCart } from "@/features/client/cart/api/actions";
import { useState, useTransition } from "react";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function ProductInfo({ product, userId }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = async () => {
    const selectedVariant = product.variants.find(
      (variant) => variant.size === selectedSize,
    );

    startTransition(async () => {
      const cart = await getOrCreateCart(userId);
      const res = await addToCart(cart.id, selectedVariant.id, userId);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to add to cart"));
        return;
      }
      toast.success("Item added to cart");
    });
  };

  return (
    <div
      className="w-full h-full flex flex-col gap-5"
      data-testid="product-info"
    >
      <div className="flex justify-between w-full">
        <h1 className="text-4xl font-bold" data-testid="product-title">
          {product.title}
        </h1>
        <HeartCheckbox productId={product.id} userId={userId} />
      </div>
      <div className="flex flex-col gap-7">
        <div>
          <h1
            className="text-lg font-bold text-muted-foreground"
            data-testid="product-brand"
          >
            {product.brand.name}
          </h1>
          <h1
            className="text-lg font-bold text-primary"
            data-testid="product-price"
          >
            €{product.price}
          </h1>
        </div>
        <Separator />
        <ProductSizes
          variants={product.variants}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
        />
        <Button
          className="rounded-full"
          onClick={handleAddToCart}
          disabled={isPending || !selectedSize || !userId}
          data-testid="add-to-cart-button"
        >
          {isPending ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              Loading...
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>
        <ProductDescription description={product.description} />
      </div>
    </div>
  );
}
