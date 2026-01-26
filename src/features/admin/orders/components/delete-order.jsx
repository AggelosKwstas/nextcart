"use client";

import { useState, useTransition } from "react";
import AppModal from "@/components/app-modal";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Trash2 } from "lucide-react";
import { useOrderContext } from "@/features/admin/orders/components/context/order-context";
import { deleteOrderById } from "../api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function DeleteOrder({ order }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { updateOptimistic } = useOrderContext();
  const [isPending, startTransition] = useTransition();
  const isDeleteEnabled = ["PENDING", "CANCELED"].includes(order.status);

  const handleDeleteOrder = async (e) => {
    e.preventDefault();
    startTransition(() => {
      updateOptimistic({ type: "delete", id: order.id });
    });
    const res = await deleteOrderById(order.id, order.status);
    if (!res.success) {
      toast.error(parseActionError(res.error, "Failed to delete order"));
      return;
    }

    setIsModalOpen(false);
    toast.success("Order deleted successfully");
  };

  return (
    <AppModal
      title="Delete Order"
      description={`Are you sure you want to delete this order? This action cannot be undone.`}
      trigger={
        <DropdownMenuItem
          className="text-destructive"
          disabled={!isDeleteEnabled}
          onSelect={(e) => e.preventDefault()}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Order
        </DropdownMenuItem>
      }
      onSubmit={handleDeleteOrder}
      submitText="Delete"
      isSubmitLoading={isPending}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
    />
  );
}
