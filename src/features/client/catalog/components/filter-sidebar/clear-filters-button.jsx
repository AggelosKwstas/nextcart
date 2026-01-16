"use client";
import { Button } from "@/components/ui/button";
import { useClientCatalogFilters } from "@/features/client/catalog/hooks/use-client-catalog-filters";

export default function ClearFiltersButton() {
  const { clearFilters } = useClientCatalogFilters();

  return (
    <Button variant="outline" onClick={clearFilters}>
      Clear Filters
    </Button>
  );
}
