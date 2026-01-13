"use client";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Pencil } from "lucide-react";
import useCategoryForm from "@/features/admin/catalog/categories/hooks/use-category-form";
import AppModal from "@/components/app-modal";
import CategoryForm from "@/features/admin/catalog/categories/components/category-form";
import { FormProvider } from "react-hook-form";

export default function EditCategory({ category }) {
  const { form, handleSubmit, isPending, isModalOpen, setIsModalOpen } =
    useCategoryForm("edit", category);

  return (
    <AppModal
      trigger={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit Category
        </DropdownMenuItem>
      }
      title="Edit Category"
      description="Edit a category in the catalog"
      submitText="Update"
      onSubmit={handleSubmit}
      isSubmitLoading={isPending}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
    >
      <FormProvider {...form}>
        <CategoryForm />
      </FormProvider>
    </AppModal>
  );
}
