import { DEFAULT_ORDERS_PAGE_SIZE } from "../contant";
import OrderTablePagination from "./oder-table-pagination";

export default function OrderTableFooter({
  currentPage,
  totalOrders,
  totalPages,
}) {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-t">
      <p>
        Showing {currentPage * DEFAULT_ORDERS_PAGE_SIZE} of {totalOrders}
      </p>
      <OrderTablePagination totalPages={totalPages} />
    </div>
  );
}
