"use client";

import { useState, useTransition } from "react";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Pencil, ShoppingBag } from "lucide-react";
import AppModal from "@/components/app-modal";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldContent,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ORDER_STATUSES } from "@/features/admin/orders/contant";
import { updateOrderStatus } from "@/features/admin/orders/api/actions";
import { useOrderContext } from "@/features/admin/orders/components/context/order-context";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function EditOrder({ order }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { updateOptimistic } = useOrderContext();
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    defaultValues: {
      status: order.status,
    },
  });

  const handleSubmit = async (data) => {
    startTransition(() => {
      updateOptimistic({ type: "update", id: order.id, data });
    });
    const res = await updateOrderStatus(order.id, data.status);

    if (!res.success) {
      toast.error(parseActionError(res.error, "Failed to update order"));
      return;
    }

    setIsModalOpen(false);
    toast.success("Order updated successfully");
  };

  return (
    <AppModal
      trigger={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit Order
        </DropdownMenuItem>
      }
      title="Edit Order"
      description={`Update details for order #${order.id.slice(0, 8)}`}
      submitText="Update"
      onSubmit={form.handleSubmit(handleSubmit)}
      open={isModalOpen}
      isSubmitLoading={isPending}
      onOpenChange={setIsModalOpen}
    >
      <FormProvider {...form}>
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <ShoppingBag className="size-4" />
              Order Status
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel>Status</FieldLabel>
                <FieldContent>
                  <Controller
                    name="status"
                    control={form.control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select order status" />
                        </SelectTrigger>
                        <SelectContent position="popper" className="max-h-80">
                          {ORDER_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>
        </div>
      </FormProvider>
    </AppModal>
  );
}
