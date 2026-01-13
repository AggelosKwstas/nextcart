"use client";

import { useState } from "react";
import AppModal from "@/components/app-modal";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Trash2 } from "lucide-react";
import { deleteBrandById } from "@/features/admin/catalog/brands/api/actions";
import { useTransition } from "react";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export default function BrandDelete({ brand }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDeleteBrand = async (e) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await deleteBrandById(brand.id);
      if (!res.success) {
        toast.error(parseActionError(res.error, "Failed to delete brand"));
        return;
      }

      setIsModalOpen(false);
      toast.success("Brand deleted successfully");
    });
  };

  return (
    <AppModal
      title="Delete Brand"
      description={`Are you sure you want to delete this brand? This action cannot be undone.`}
      trigger={
        <DropdownMenuItem
          className="text-destructive"
          onSelect={(e) => e.preventDefault()}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Brand
        </DropdownMenuItem>
      }
      onSubmit={handleDeleteBrand}
      submitText="Delete"
      isSubmitLoading={isPending}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
    />
  );
}
