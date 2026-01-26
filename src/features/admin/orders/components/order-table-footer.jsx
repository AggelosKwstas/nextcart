import { DEFAULT_ORDERS_PAGE_SIZE } from "../contant";
import OrderTablePagination from "./oder-table-pagination";

export default function OrderTableFooter({
  currentPage,
  totalOrders,
  totalPages,
}) {
  const showing = Math.min(currentPage * DEFAULT_ORDERS_PAGE_SIZE, totalOrders);

  return (
    <div className="flex items-center justify-between px-6 py-3 border-t">
      <p>
        Showing {showing} of {totalOrders}
      </p>
      <OrderTablePagination totalPages={totalPages} />
    </div>
  );
}
