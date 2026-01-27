import OrderItems from "@/components/client-layout/header/orders/order-items";
import { Suspense } from "react";
import Loader from "@/components/loader";

export default function OrdersPage() {
  return (
    <Suspense fallback={<Loader />}>
      <OrderItems />
    </Suspense>
  );
}
