"use client";

import { useState, useTransition } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import AppModal from "@/components/app-modal";
import { createProduct } from "@/features/catalog/products/api/actions";
import { CreateProductSchema } from "./create-product-schema";
import CreateProductForm from "./create-product-form";
import { toast } from "sonner";

export default function CreateProduct() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const methods = useForm({
    resolver: zodResolver(CreateProductSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      brand: "",
      category: "",
      gender: "",
      color: "",
      images: [""],
      variants: [{ size: "", stock: 0, sku: "" }],
    },
  });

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
        <CreateProductForm />
      </FormProvider>
    </AppModal>
  );
}
