"use client";

import { useState, useTransition } from "react";
import { Pencil } from "lucide-react";
import { useBrandForm } from "@/features/admin/catalog/brands/hooks/use-brand-form";
import AppModal from "@/components/app-modal";
import BrandForm from "@/features/admin/catalog/brands/components/brand-form";
import { FormProvider } from "react-hook-form";
import { updateBrand } from "@/features/admin/catalog/brands/api/actions";
import { toast } from "sonner";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function EditBrand({ brand }) {
  const { form } = useBrandForm(brand);
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = form.handleSubmit(
    (data) => {
      startTransition(async () => {
        const res = await updateBrand(data);
        if (!res.success) {
          toast.error(parseActionError(res.error, "Failed to update brand"));
          return;
        }

        setIsModalOpen(false);
        form.reset();
        toast.success("Brand updated successfully");
      });
    },
    (errors) => {
      const firstError = Object.values(errors)[0];
      toast.error(firstError?.message || "Please fix form errors");
    }
  );

  return (
    <AppModal
      trigger={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit Brand
        </DropdownMenuItem>
      }
      title="Edit Brand"
      description="Edit a brand in the catalog"
      submitText="Update"
      onSubmit={handleSubmit}
      isSubmitLoading={isPending}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
    >
      <FormProvider {...form}>
        <BrandForm />
      </FormProvider>
    </AppModal>
  );
}
