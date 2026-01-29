"use client";

import { useForm } from "react-hook-form";
import {
  CreateCategorySchema,
  UpdateCategorySchema,
} from "@/features/admin/catalog/categories/schema/category-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createCategory,
  updateCategory,
} from "@/features/admin/catalog/categories/api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";
import { useTransition, useContext } from "react";
import { useState, useEffect } from "react";
import { CategoryContext } from "@/features/admin/catalog/categories/context/category-context";

export default function useCategoryForm(mode = "create", data = null) {
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const context = useContext(CategoryContext);
  const updateOptimistic = context?.updateOptimistic;
  const form = useForm({
    resolver: zodResolver(
      mode === "create" ? CreateCategorySchema : UpdateCategorySchema,
    ),
    defaultValues: {
      name: "",
      slug: "",
      parentId: null,
      ...data,
      image: data?.image?.length ? data.image : "",
    },
  });
  const onSubmit = mode === "create" ? createCategory : updateCategory;
  const handleSubmit = form.handleSubmit(
    (data) => {
      startTransition(async () => {
        if (mode === "update" && updateOptimistic) {
          updateOptimistic({ type: "update", id: data.id, data });
        }
        const res = await onSubmit(data);
        if (!res.success) {
          toast.error(
            parseActionError(res.error, "Failed to " + mode + " category"),
          );
          return;
        }

        setIsModalOpen(false);
        form.reset();
        toast.success(
          mode === "create"
            ? "Category created successfully"
            : "Category updated successfully",
        );
      });
    },
    (errors) => {
      const firstError = Object.values(errors)[0];
      toast.error(firstError?.message || "Please fix form errors");
    },
  );

  useEffect(() => {
    if (!isModalOpen) form.reset();
  }, [isModalOpen, form]);

  return {
    form,
    handleSubmit,
    isPending,
    isModalOpen,
    setIsModalOpen,
  };
}
