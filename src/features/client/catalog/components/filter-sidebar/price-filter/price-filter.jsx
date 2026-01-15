"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useClientCatalogFilters } from "@/features/client/catalog/hooks/use-client-catalog-filters";

const PriceFilter = () => {
  const { filters, setFilters } = useClientCatalogFilters();
  const [value, setValue] = useState([filters.minPrice, filters.maxPrice]);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Label htmlFor="price-slider text-sm">Price Range</Label>
      <Slider
        id="price-slider"
        max={1000}
        min={0}
        onValueChange={(value) => {
          setValue(value);
          setFilters((prev) => ({
            ...prev,
            minPrice: value[0],
            maxPrice: value[1],
          }));
        }}
        value={value}
      />
      <div className="flex items-center justify-between text-muted-foreground text-sm">
        <span>${value[0]}</span>
        <span>${value[1]}</span>
      </div>
    </div>
  );
};

export default PriceFilter;
