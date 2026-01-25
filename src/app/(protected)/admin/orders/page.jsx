import { Suspense } from "react";
import OrderLoading from "@/features/admin/orders/components/order-loading";
import OrderTableLoader from "@/features/admin/orders/components/order-table-loader";

export default async function OrdersPage({ searchParams }) {
  const { id = "", email = "" } = await searchParams;

  return (
    <Suspense fallback={<OrderLoading />}>
      <OrderTableLoader columnInput={{ id, email }} />
    </Suspense>
  );
}
