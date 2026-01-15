"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { useClientCatalogFilters } from "@/features/client/catalog/hooks/use-client-catalog-filters";

export default function CategoryFilter({ categories }) {
  const [showAll, setShowAll] = useState(false);
  const visibleCategories = showAll ? categories : categories.slice(0, 10);
  const { filters, handleFilterChange } = useClientCatalogFilters();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-sm">Categories</h3>
      <div className="grid grid-cols-1 gap-2 w-full">
        {visibleCategories.map((category) => (
          <div key={category.id} className="flex items-center gap-2">
            <Checkbox
              value={category.id}
              checked={filters.categories?.includes(category.name)}
              onCheckedChange={() =>
                handleFilterChange("categories", category.name)
              }
            />
            <label htmlFor={category.id}>{category.name}</label>
          </div>
        ))}
      </div>
      <div className="flex justify-start w-full h-full">
        {categories.length > 10 &&
          (!showAll ? (
            <Button variant="ghost" size="sm" onClick={() => setShowAll(true)}>
              Load More ({categories.length - 10} more)
              <ChevronDown className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setShowAll(false)}>
              Show Less
              <ChevronUp className="h-4 w-4" />
            </Button>
          ))}
      </div>
    </div>
  );
}
