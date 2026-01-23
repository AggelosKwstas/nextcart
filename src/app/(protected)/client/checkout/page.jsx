import OrderAddress from "@/features/client/orders/components/order-address";
import OrderDetails from "@/features/client/orders/components/order-details";
import Loader from "@/components/loader";
import { Suspense } from "react";

export default function CheckoutPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_500px] gap-10 items-start w-full">
      <Suspense fallback={<Loader />}>
        <OrderAddress />
      </Suspense>
      <Suspense fallback={<Loader />}>
        <OrderDetails />
      </Suspense>
    </div>
  );
}
