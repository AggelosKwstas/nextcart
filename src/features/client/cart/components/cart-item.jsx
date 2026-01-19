import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { removeFromCart } from "@/features/client/cart/api/actions";
import { useTransition } from "react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function CartItem({ item, removeLocalCartItem }) {
  const { variant, quantity } = item;
  const { product, size } = variant;
  const [isPending, startTransition] = useTransition();

  const handleRemoveFromCart = async () => {
    startTransition(async () => {
      const res = await removeFromCart(item.id);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to remove from cart"));
        return;
      }

      removeLocalCartItem(item.variant.id);
      toast.success("Item removed from cart");
    });
  };

  return (
    <div className="flex gap-4 p-3 border rounded-lg hover:bg-accent/50 transition-colors group">
      <div className="relative w-16 h-16 rounded overflow-hidden shrink-0">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="space-y-0.5">
          <p className="font-medium text-sm truncate">{product.title}</p>
          <p className="text-xs text-muted-foreground">Size: {size}</p>
        </div>
        <p className="text-xs text-muted-foreground">Qty: {quantity}</p>
      </div>

      <div className="flex flex-col justify-between items-end shrink-0">
        <p className="font-semibold text-sm whitespace-nowrap">
          €{(product.price * quantity).toFixed(2)}
        </p>
        <Button
          onClick={handleRemoveFromCart}
          disabled={isPending}
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          {isPending ? (
            <Spinner className="h-4 w-4" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
