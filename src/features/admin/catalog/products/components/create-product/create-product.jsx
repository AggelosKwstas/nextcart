"use client";

import { useState, useTransition } from "react";
import { FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import AppModal from "@/components/app-modal";
import { createProduct } from "@/features/admin/catalog/products/api/actions";
import CreateProductForm from "./create-product-form";
import { toast } from "sonner";
import { useProductForm } from "../../hooks/use-product-form";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function CreateProduct({ brands, categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const methods = useProductForm();

  const handleSubmit = methods.handleSubmit(
    (data) => {
      startTransition(async () => {
        const res = await createProduct(data);
        if (!res.success) {
          toast.error(parseActionError(res.error, "Failed to create product"));
          return;
        }

        setIsOpen(false);
        methods.reset();
        toast.success("Product created successfully");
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
          Add Product
        </Button>
      }
      title="Add Product"
      description="Add a new product to the catalog"
      onSubmit={handleSubmit}
      isSubmitLoading={isPending}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <FormProvider {...methods}>
        <CreateProductForm brands={brands} categories={categories} />
      </FormProvider>
    </AppModal>
  );
}
