"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function StatusFilter({
  options,
  selectedOptions,
  onChange,
  title = "Status",
}) {
  return (
    <div className="space-y-3">
      <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {title}
      </Label>
      <div className="grid grid-cols-2 gap-y-2 gap-x-4">
        {options.map((option) => (
          <div key={option} className="flex items-center space-x-2.5">
            <Checkbox
              id={`filter-${option}`}
              checked={selectedOptions.includes(option)}
              onCheckedChange={(checked) => {
                if (checked) {
                  onChange([...selectedOptions, option]);
                } else {
                  onChange(selectedOptions.filter((s) => s !== option));
                }
              }}
              className="size-3.5"
            />
            <Label
              htmlFor={`filter-${option}`}
              className="text-[12px] font-medium cursor-pointer"
            >
              {option.charAt(0) + option.slice(1).toLowerCase()}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}
