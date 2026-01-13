"use client";

import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { useCategoryFilters } from "@/features/admin/catalog/categories/hooks/use-category-filters";
import { Search } from "lucide-react";

export default function CategoryTableSearch() {
  const { query, setQuery } = useCategoryFilters();

  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        placeholder="Search categories..."
        onChange={(e) => setQuery(e.target.value)}
        value={query}
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
