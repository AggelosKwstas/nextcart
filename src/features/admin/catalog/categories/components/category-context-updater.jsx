"use client";

import { useEffect } from "react";
import { useCategoryContext } from "@/features/admin/catalog/categories/context/category-context";

export default function CategoryContextUpdater({ allCategories }) {
  const { setAllCategories } = useCategoryContext();

  useEffect(() => {
    setAllCategories(allCategories);
  }, [allCategories, setAllCategories]);

  return null;
}
