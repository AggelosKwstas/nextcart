"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useClientCatalogFilters } from "@/features/client/catalog/hooks/use-client-catalog-filters";

export default function BrandFilterGrid({ brands }) {
  const [showAll, setShowAll] = useState(false);
  const visibleBrands = showAll ? brands : brands.slice(0, 10);
  const { filters, handleFilterChange } = useClientCatalogFilters();
  return (
    <>
      <div className="grid grid-cols-1 gap-2 w-full">
        {visibleBrands.map((brand) => (
          <div
            key={brand.id}
            className="flex items-center gap-2"
            data-testid="brand-filter"
          >
            <Checkbox
              id={brand.id}
              value={brand.id}
              checked={filters.brands?.includes(brand.name)}
              onCheckedChange={() => handleFilterChange("brands", brand.name)}
            />
            <label htmlFor={brand.id}>{brand.name}</label>
          </div>
        ))}
      </div>
      <div className="flex justify-start w-full h-full">
        {brands.length > 10 &&
          (!showAll ? (
            <Button variant="ghost" size="sm" onClick={() => setShowAll(true)}>
              Load More
              <ChevronDown className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setShowAll(false)}>
              Show Less
              <ChevronUp className="h-4 w-4" />
            </Button>
          ))}
      </div>
    </>
  );
}
