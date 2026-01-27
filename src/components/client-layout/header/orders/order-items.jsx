import { getCurrentUserId } from "@/lib/auth-utils";
import { getUserOrders } from "@/features/client/orders/api/queries";
import OrderCard from "./order-card";
import AppEmpty from "@/features/client/catalog/components/app-empty";
import { Package } from "lucide-react";

export default async function OrderItems() {
  const userId = await getCurrentUserId();
  const userOrders = await getUserOrders(userId);

  if (!userOrders?.length)
    return (
      <div className="flex items-center justify-center h-full">
        <AppEmpty
          icon={Package}
          title="No orders yet."
          description="Add some orders to your list."
        />
      </div>
    );

  return (
    <div className="space-y-2 h-full">
      <div>
        <h1 className="text-2xl font-bold">My Orders</h1>
        <p className="text-muted-foreground">View your orders.</p>
      </div>
      <div className="flex flex-col gap-2">
        {userOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
