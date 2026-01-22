"use client";

import { ProductCard } from "./product-card";
import { removeFromCart } from "@/features/client/cart/api/actions";
import { useTransition } from "react";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";
import { useSession } from "@/lib/auth-client";

export default function CartItem({ item, removeLocalCartItem }) {
  const { variant, quantity } = item;
  const { product, size } = variant;
  const [isPending, startTransition] = useTransition();
  const { data: session } = useSession();

  const handleRemoveFromCart = () => {
    startTransition(async () => {
      const res = await removeFromCart(item.id, session?.user.id);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to remove from cart"));
        return;
      }

      removeLocalCartItem(item.variant.id);
      toast.success("Item removed from cart");
    });
  };

  return (
    <ProductCard
      product={{ ...product, price: product.price * quantity }}
      subtitle={`Size: ${size}`}
      secondaryText={`Qty: ${quantity}`}
      onRemove={handleRemoveFromCart}
      isPending={isPending}
    />
  );
}
