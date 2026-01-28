"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useOrderFilters } from "../hooks/use-order-filters";

export function CustomerColumn() {
  const { columnInput, handleColumnInputChange } = useOrderFilters();

  return (
    <div className="flex flex-col gap-2 py-2 min-w-[100px]">
      <span className="font-bold text-foreground">Customer</span>
      <div className="relative group">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground transition-colors group-focus-within:text-primary" />
        <Input
          placeholder="Filter email..."
          className="pl-7 h-8 text-[11px] bg-muted/40 border-transparent transition-all focus-visible:bg-background focus-visible:ring-1 focus-visible:border-input"
          value={columnInput.email}
          onChange={(e) => handleColumnInputChange({ email: e.target.value })}
        />
      </div>
    </div>
  );
}
