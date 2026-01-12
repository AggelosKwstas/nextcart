"use client";

import { useForm } from "react-hook-form";
import {
  CreateCategorySchema,
  UpdateCategorySchema,
} from "@/features/catalog/categories/schema/category-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createCategory,
  updateCategory,
} from "@/features/catalog/categories/api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";
import { useTransition } from "react";
import { useState, useEffect } from "react";

export default function useCategoryForm(mode = "create", data = null) {
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const form = useForm({
    resolver: zodResolver(
      mode === "create" ? CreateCategorySchema : UpdateCategorySchema
    ),
    defaultValues: {
      name: "",
      ...data,
    },
  });

  const onSubmit = mode === "create" ? createCategory : updateCategory;
  const handleSubmit = form.handleSubmit(
    (data) => {
      startTransition(async () => {
        const res = await onSubmit(data);
        if (!res.success) {
          toast.error(
            parseActionError(res.error, "Failed to " + mode + " category")
          );
          return;
        }

        setIsModalOpen(false);
        form.reset();
        toast.success(
          mode === "create"
            ? "Category created successfully"
            : "Category updated successfully"
        );
      });
    },
    (errors) => {
      const firstError = Object.values(errors)[0];
      toast.error(firstError?.message || "Please fix form errors");
    }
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
