import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-utils";
import { getCartItems } from "./api/queries";
import { Fragment } from "react";

export default async function OrderDetails() {
  const user = await getCurrentUser();
  const cartItems = await getCartItems(user?.id);

  const date = new Date();
  date.setDate(date.getDate() + 7);
  const formattedDate = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

  console.log("cartItems", cartItems);

  const total = cartItems.reduce(
    (acc, item) => acc + item.variant.product.price * item.quantity,
    0,
  );

  const shippingFees = total > 100 ? 0 : 5;

  return (
    <div className="flex flex-col p-6 space-y-4 border shadow-sm rounded-xl min-h-[400px] h-full">
      <div>
        <h1 className="text-2xl font-bold text-primary">Estimated Delivery</h1>
        <p className="text-lg font-bold text-foreground">{formattedDate}</p>
      </div>
      <div className="grid grid-cols-[1fr_auto_auto] gap-x-10 gap-y-4 items-center">
        {cartItems.map((item) => (
          <Fragment key={item.id}>
            <p className="text-base font-medium text-muted-foreground">
              {item.variant.product.title}
            </p>
            <p className="text-base font-medium text-muted-foreground">
              {item.quantity}x
            </p>
            <p className="text-base font-medium text-muted-foreground">
              €{item.variant.product.price * item.quantity}
            </p>
          </Fragment>
        ))}
      </div>
      <Separator />
      <div className="grid grid-cols-2 grid-rows-3 gap-y-4">
        <div className="text-start text-muted-foreground">Subtotal</div>
        <div className="text-end font-medium">{total}€</div>

        <div className="text-start text-muted-foreground">Shipping</div>
        <div className="text-end font-medium">
          {shippingFees === 0 ? "Free" : shippingFees + "€"}
        </div>

        <div className="text-start text-lg font-bold">Total</div>
        <div className="text-end text-lg font-bold">
          {total + shippingFees}€
        </div>
      </div>
      <div className="flex-1"></div>
      <Button className="w-full rounded-full">
        Confirm and pay
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
