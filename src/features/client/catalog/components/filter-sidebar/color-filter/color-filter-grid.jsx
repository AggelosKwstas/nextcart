"use client";
import { Checkbox } from "@/components/ui/checkbox";

export default function ColorFilterGrid({ colors }) {
  return (
    <div className="grid grid-cols-1 gap-2 w-full">
      {colors.map((color) => (
        <div key={color.id} className="flex items-center gap-2">
          <Checkbox value={color.id} />
          <label htmlFor={color.id}>{color.name}</label>
        </div>
      ))}
    </div>
  );
}
