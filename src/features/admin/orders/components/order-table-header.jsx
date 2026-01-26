import { OrderTableSort } from "./order-table-sort";
import { OrderTableFilter } from "./order-table-filter";
import ActiveFilters from "./filters/active-filters";

export default function OrderTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      </div>
      <div className="flex items-center gap-3">
        <ActiveFilters />
        <OrderTableFilter />
        <OrderTableSort />
      </div>
    </div>
  );
}
