"use client";

import { useState } from "react";
import AppModal from "@/components/app-modal";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Trash2 } from "lucide-react";
import { deleteCategoryById } from "@/features/admin/catalog/categories/api/actions";
import { useTransition } from "react";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";
import { useCategoryContext } from "@/features/admin/catalog/categories/context/category-context";

export default function DeleteCategory({ category }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { updateOptimistic } = useCategoryContext();

  const handleDeleteCategory = async (e) => {
    e.preventDefault();
    startTransition(async () => {
      updateOptimistic({ type: "delete", id: category.id });
      const res = await deleteCategoryById(category.id);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to delete category"));
        return;
      }

      setIsModalOpen(false);
      toast.success("Category deleted successfully");
    });
  };

  return (
    <AppModal
      title="Delete Category"
      description={`Are you sure you want to delete this category? This action cannot be undone.`}
      trigger={
        <DropdownMenuItem
          className="text-destructive"
          onSelect={(e) => e.preventDefault()}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Category
        </DropdownMenuItem>
      }
      onSubmit={handleDeleteCategory}
      submitText="Delete"
      isSubmitLoading={isPending}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
    />
  );
}
