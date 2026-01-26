"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Filter } from "lucide-react";
import { useState } from "react";
import { StatusFilter } from "./filters/status-filter";
import { DateRangeFilter } from "./filters/date-range-filter";
import { RangeSliderFilter } from "./filters/range-slider-filter";
import { ORDER_STATUSES } from "@/features/admin/orders/contant";
import { useOrderFilters } from "../hooks/use-order-filters";

export function OrderTableFilter() {
  const { filters, setFilters, handleFilterChange, clearFilters } =
    useOrderFilters();
  const [dateRange, setDateRange] = useState({
    from: filters.fromDate || undefined,
    to: filters.toDate || undefined,
  });
  const [totalRange, setTotalRange] = useState([
    filters.minPrice || 0,
    filters.maxPrice || 2000,
  ]);

  const handleDateRangeChange = (range) => {
    const from = range.from instanceof Date ? range.from.toISOString() : "";
    const to = range.to instanceof Date ? range.to.toISOString() : "";

    setFilters((prev) => ({
      ...prev,
      fromDate: from,
      toDate: to,
    }));

    setDateRange(range);
  };

  const handleTotalRangeChange = (range) => {
    setTotalRange(range);
    setFilters((prev) => ({
      ...prev,
      minPrice: range[0],
      maxPrice: range[1],
    }));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-2">
          <Filter className="h-3.5 w-3.5" />
          <span>Filters Orders</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-80 p-4 shadow-xl border-border/50"
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">Filter Orders</h4>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground"
              onClick={() => {
                clearFilters();
                setDateRange({ from: undefined, to: undefined });
                setTotalRange([0, 2000]);
              }}
            >
              Reset All
            </Button>
          </div>

          <Separator />

          <StatusFilter
            options={ORDER_STATUSES}
            selectedOptions={filters.status}
            title="Status"
            onChange={(value) => handleFilterChange("status", value)}
          />

          <Separator />

          <DateRangeFilter
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
            title="Order Date"
          />

          <Separator />

          <RangeSliderFilter
            title="Total Value"
            value={totalRange}
            onValueChange={handleTotalRangeChange}
            min={0}
            max={1000}
            step={10}
            prefix="€"
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
