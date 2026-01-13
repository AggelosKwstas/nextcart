"use client";

import { useState, useTransition } from "react";
import { FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AppModal from "@/components/app-modal";
import {
  updateProduct,
  deleteProduct,
} from "@/features/admin/catalog/products/api/actions";
import { toast } from "sonner";
import CreateProductForm from "./create-product/create-product-form";
import { useProductForm } from "../hooks/use-product-form";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function ProductActions({ product, categories, brands }) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const methods = useProductForm(product);

  const handleDeleteProduct = async (e) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await deleteProduct(product.id);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to delete product"));
        return;
      }

      setIsDeleteModalOpen(false);
      toast.success("Product deleted successfully");
    });
  };

  const handleUpdateProduct = methods.handleSubmit(
    (data) => {
      startTransition(async () => {
        const res = await updateProduct(product.id, data);
        if (!res.success) {
          toast.error(parseActionError(res.error, "Failed to update product"));
          return;
        }

        setIsEditModalOpen(false);
        toast.success("Product updated successfully");
      });
    },
    (errors) => {
      const firstError = Object.values(errors)[0];
      toast.error(firstError?.message || "Please fix form errors");
    }
  );

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setIsEditModalOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Product
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive"
            onSelect={() => setIsDeleteModalOpen(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Product
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AppModal
        title="Edit Product"
        description={`Edit ${product.title}`}
        onSubmit={handleUpdateProduct}
        submitText="Update"
        isSubmitLoading={isPending}
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
      >
        <FormProvider {...methods}>
          <CreateProductForm categories={categories} brands={brands} />
        </FormProvider>
      </AppModal>

      <AppModal
        title="Delete Product"
        description={`Are you sure you want to delete ${product.title}? This action cannot be undone.`}
        onSubmit={handleDeleteProduct}
        submitText="Delete"
        isSubmitLoading={isPending}
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
      />
    </>
  );
}
