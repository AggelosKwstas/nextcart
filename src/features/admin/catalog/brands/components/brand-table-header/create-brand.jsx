"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import { useBrandForm } from "@/features/admin/catalog/brands/hooks/use-brand-form";
import AppModal from "@/components/app-modal";
import BrandForm from "@/features/admin/catalog/brands/components/brand-form";
import { FormProvider } from "react-hook-form";
import { createBrand } from "@/features/admin/catalog/brands/api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function CreateBrand() {
  const { form } = useBrandForm();
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = form.handleSubmit(
    (data) => {
      startTransition(async () => {
        const res = await createBrand(data);
        if (!res.success) {
          toast.error(parseActionError(res.error, "Failed to create brand"));
          return;
        }

        setIsModalOpen(false);
        form.reset();
        toast.success("Brand created successfully");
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
        <Button>
          <FilePlus />
          Add Brand
        </Button>
      }
      title="Add Brand"
      description="Add a new brand to the catalog"
      submitText="Create"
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
