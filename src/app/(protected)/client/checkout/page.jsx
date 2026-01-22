import OrderAddress from "@/features/client/orders/order-address";
import OrderDetails from "@/features/client/orders/order-details";

export default function CheckoutPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_500px] gap-10 items-start w-full">
      <OrderAddress />
      <OrderDetails />
    </div>
  );
}
