"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import { useBrandForm } from "@/features/catalog/brands/hooks/use-brand-form";
import AppModal from "@/components/app-modal";
import BrandForm from "@/features/catalog/brands/components/brand-form";
import { FormProvider } from "react-hook-form";
import { createBrand } from "@/features/catalog/brands/api/actions";
import { toast } from "sonner";

export default function AddBrand() {
  const { form } = useBrandForm();
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await createBrand(form.getValues());
      if (!res.success) {
        toast.error(res.error.message);
        return;
      }

      setIsModalOpen(false);
      form.reset();
      toast.success("Brand created successfully");
    });
  };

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
