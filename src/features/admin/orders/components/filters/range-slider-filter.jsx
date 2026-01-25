"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export function RangeSliderFilter({
  title,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  prefix = "",
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground text-nowrap">
          {title}
        </Label>
        <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
          {prefix}
          {value[0]} - {prefix}
          {value[1]}
        </span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        className="py-1"
      />
    </div>
  );
}
