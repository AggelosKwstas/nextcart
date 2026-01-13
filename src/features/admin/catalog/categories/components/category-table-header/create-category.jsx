"use client";

import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import useCategoryForm from "@/features/admin/catalog/categories/hooks/use-category-form";
import AppModal from "@/components/app-modal";
import CategoryForm from "@/features/admin/catalog/categories/components/category-form";
import { FormProvider } from "react-hook-form";

export default function CreateCategory() {
  const { form, handleSubmit, isPending, isModalOpen, setIsModalOpen } =
    useCategoryForm();

  return (
    <AppModal
      trigger={
        <Button>
          <FilePlus />
          Add Category
        </Button>
      }
      title="Add Category"
      description="Add a new category to the catalog"
      submitText="Create"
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
