import { OrderTableSort } from "./order-table-sort";

export default function OrderTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      </div>
      <div className="flex items-center gap-2">
        <OrderTableSort />
      </div>
    </div>
  );
}
