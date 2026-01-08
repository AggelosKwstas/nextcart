"use client";

import { useState, useTransition } from "react";
import { FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import AppModal from "@/components/app-modal";
import { createProduct } from "@/features/catalog/products/api/actions";
import CreateProductForm from "./create-product-form";
import { toast } from "sonner";
import { useProductForm } from "../../hooks/use-product-form";

export default function CreateProduct({ brands, categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const methods = useProductForm();

  const handleSubmit = (e) => {
    e.preventDefault();
    methods.handleSubmit((data) => {
      startTransition(async () => {
        const res = await createProduct(data);
        if (!res.success) {
          toast.error(res.error.message);
          return;
        }

        setIsOpen(false);
        methods.reset();
        toast.success("Product created successfully");
      });
    })();
  };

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
