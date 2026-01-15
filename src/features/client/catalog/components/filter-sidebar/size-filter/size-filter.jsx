"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { PRODUCT_SIZES } from "@/constants/constants";

export default function SizeFilter() {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-sm">Size</h3>
      <div className="grid grid-cols-1 gap-2 w-full">
        {PRODUCT_SIZES.map((size) => (
          <div key={size} className="flex items-center gap-2">
            <Checkbox value={size} />
            <label htmlFor={size}>{size}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
