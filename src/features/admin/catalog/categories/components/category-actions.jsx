"use client";

import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import EditCategory from "@/features/admin/catalog/categories/components/category-table-header/edit-category";
import DeleteCategory from "@/features/admin/catalog/categories/components/delete-category";

export default function CategoryActions({ category }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <EditCategory category={category} />
        <DeleteCategory category={category} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
