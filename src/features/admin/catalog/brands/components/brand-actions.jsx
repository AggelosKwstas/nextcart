"use client";

import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import BrandDelete from "@/features/admin/catalog/brands/components/brand-delete";
import EditBrand from "@/features/admin/catalog/brands/components/brand-table-header/edit-brand";

export default function BrandActions({ brand }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <EditBrand brand={brand} />
        <BrandDelete brand={brand} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
