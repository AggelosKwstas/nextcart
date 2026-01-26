import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "./status-badge";
import { IdColumn } from "./id-column";
import { CustomerColumn } from "./customer-column";
import OrderTableActions from "./order-table-actions";

export default function OrderTable({ orders }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="align-top">
            <IdColumn />
          </TableHead>
          <TableHead className="align-top">
            <CustomerColumn />
          </TableHead>
          <TableHead className="font-bold align-top pt-4">Status</TableHead>
          <TableHead className="font-bold align-top pt-4">Total</TableHead>
          <TableHead className="font-bold align-top pt-4">Items</TableHead>
          <TableHead className="font-bold align-top pt-4">Created At</TableHead>
          <TableHead className="text-right font-bold w-12 align-top pt-4">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {order.id}
            </TableCell>
            <TableCell className="font-medium">{order.user.email}</TableCell>
            <TableCell>
              <StatusBadge status={order.status} />
            </TableCell>
            <TableCell>{order.total.toFixed(2)} €</TableCell>
            <TableCell>{order._count.items}</TableCell>
            <TableCell>
              {new Date(order.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell className="text-right">
              <OrderTableActions order={order} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
