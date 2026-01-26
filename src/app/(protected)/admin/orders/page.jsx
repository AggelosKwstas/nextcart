import { Suspense } from "react";
import OrderLoading from "@/features/admin/orders/components/order-loading";
import OrderTableLoader from "@/features/admin/orders/components/order-table-loader";
import OrderTableHeader from "@/features/admin/orders/components/order-table-header";

export default async function OrdersPage({ searchParams }) {
  const {
    id = "",
    email = "",
    sort = "newest",
    page = "1",
    ...filters
  } = await searchParams;

  return (
    <>
      <OrderTableHeader />
      <Suspense
        fallback={<OrderLoading />}
        key={JSON.stringify({ sort, page, filters })}
      >
        <OrderTableLoader
          columnInput={{ id, email }}
          sort={sort}
          filters={filters}
          page={page}
        />
      </Suspense>
    </>
  );
}
