"use client";

import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { useBrandFilters } from "@/features/admin/catalog/brands/hooks/use-brand-filters";

export default function BrandTableSearch() {
  const { query, setQuery } = useBrandFilters();

  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        placeholder="Search brands..."
        onChange={(e) => setQuery(e.target.value)}
        value={query}
      />
    </InputGroup>
  );
}
