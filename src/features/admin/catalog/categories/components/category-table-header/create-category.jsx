"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FilePlus, Loader2 } from "lucide-react";
import useCategoryForm from "@/features/admin/catalog/categories/hooks/use-category-form";
import AppModal from "@/components/app-modal";
import CategoryForm from "@/features/admin/catalog/categories/components/category-form";
import { FormProvider } from "react-hook-form";
import { getAllCategories } from "@/features/admin/catalog/categories/api/actions";
import { toast } from "sonner";

export default function CreateCategory() {
  const { form, handleSubmit, isPending, isModalOpen, setIsModalOpen } =
    useCategoryForm();

  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);

  const handleOpenModal = async () => {
    setIsLoadingCategories(true);
    try {
      const data = await getAllCategories();
      setCategories(data);
      setIsModalOpen(true);
    } catch (error) {
      toast.error("Failed to fetch categories", error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  return (
    <>
      <Button onClick={handleOpenModal} disabled={isLoadingCategories}>
        {isLoadingCategories ? (
          <Loader2 className="animate-spin" />
        ) : (
          <FilePlus />
        )}
        {isLoadingCategories ? "Loading..." : "Add Category"}
      </Button>

      <AppModal
        controlled
        title="Add Category"
        description="Add a new category to the catalog"
        submitText="Create"
        onSubmit={handleSubmit}
        isSubmitLoading={isPending}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      >
        <FormProvider {...form}>
          <CategoryForm categories={categories} />
        </FormProvider>
      </AppModal>
    </>
  );
}
