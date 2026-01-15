"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function BrandFilterGrid({ brands }) {
  const [showAll, setShowAll] = useState(false);
  const visibleBrands = showAll ? brands : brands.slice(0, 10);
  return (
    <>
      <div className="grid grid-cols-1 gap-2 w-full">
        {visibleBrands.map((brand) => (
          <div key={brand.id} className="flex items-center gap-2">
            <Checkbox value={brand.id} />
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
