import { StatusBadge } from "@/features/admin/orders/components/status-badge";

export default function OrderCard({ order }) {
  return (
    <div className="w-full border rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex flex-col">
          {order.items.map((item) => (
            <p key={item.id}>
              {item.quantity} x {item.productTitle}
            </p>
          ))}
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="space-y-2 max-w-3/4 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-tight">
              Order Number
            </span>
            <span className="font-medium text-foreground">{order.id}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-tight">
              Order Address
            </span>
            <div className="flex flex-col leading-relaxed">
              <span className="font-medium">{order.address.street}</span>
              <span className="font-medium">{order.address.postalCode}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-tight">
              Order Date
            </span>
            <span className="font-medium text-foreground">
              {new Date(order.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
