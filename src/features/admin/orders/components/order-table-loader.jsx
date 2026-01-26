import {
  getOrdersCached,
  getOrderCountCached,
} from "@/features/admin/orders/api/queries";
import OrderTable from "./order-table";
import { DEFAULT_ORDERS_PAGE_SIZE } from "../contant";
import OrderTableFooter from "./order-table-footer";
import { OrderProvider } from "@/features/admin/orders/components/context/order-context";

export default async function OrderTableLoader({
  columnInput,
  sort,
  filters,
  page,
}) {
  const pageSize = DEFAULT_ORDERS_PAGE_SIZE;
  const [orders, orderCount] = await Promise.all([
    getOrdersCached(
      columnInput,
      sort,
      filters,
      (page - 1) * pageSize, // skip
      pageSize, // take
    ),
    getOrderCountCached(columnInput, filters),
  ]);

  return (
    <div className="border rounded-md mt-4">
      <OrderProvider orders={orders}>
        <OrderTable orders={orders} />
      </OrderProvider>
      <OrderTableFooter
        currentPage={page}
        totalOrders={orderCount}
        totalPages={Math.ceil(orderCount / pageSize)}
      />
    </div>
  );
}
