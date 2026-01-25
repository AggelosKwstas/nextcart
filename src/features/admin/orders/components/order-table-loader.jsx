import { getOrdersCached } from "@/features/admin/orders/api/queries";
import OrderTable from "./order-table";

export default async function OrderTableLoader({ columnInput, sort, filters }) {
  const orders = await getOrdersCached(columnInput, sort, filters);
  return (
    <div className="border rounded-md mt-4">
      <OrderTable orders={orders} />
    </div>
  );
}
