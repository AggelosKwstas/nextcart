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
  const { filters, handleFilterChange } = useOrderFilters();

  //   const [dateRange, setDateRange] = useState({
  //     from: filters.fromDate || undefined,
  //     to: filters.toDate || undefined,
  //   });
  //   const [totalRange, setTotalRange] = useState([
  //     filters.totalRange[0] || 0,
  //     filters.totalRange[1] || 2000,
  //   ]);
  //   const [itemsRange, setItemsRange] = useState([
  //     filters.itemsRange[0] || 0,
  //     filters.itemsRange[1] || 50,
  //   ]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-2">
          <Filter className="h-3.5 w-3.5" />
          <span>Filters</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-80 p-4 shadow-xl border-border/50"
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">Filter Orders</h4>
            {/* <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground"
              onClick={() => {
                setSelectedStatuses([]);
                setDateRange({ from: undefined, to: undefined });
                setTotalRange([0, 2000]);
                setItemsRange([0, 50]);
              }}
            >
              Reset All
            </Button> */}
          </div>

          <Separator />

          <StatusFilter
            options={ORDER_STATUSES}
            selectedOptions={filters.status}
            title="Status"
            onChange={(value) => handleFilterChange("status", value)}
          />
          {/* 
          <Separator />

          <DateRangeFilter
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            title="Order Date"
          />

          <Separator />

          <RangeSliderFilter
            title="Total Value"
            value={totalRange}
            onValueChange={setTotalRange}
            min={0}
            max={5000}
            step={10}
            prefix="€"
          />

          <Separator />

          <RangeSliderFilter
            title="Items Count"
            value={itemsRange}
            onValueChange={setItemsRange}
            min={0}
            max={100}
            step={1}
          />

          <Button className="w-full h-9 text-xs font-semibold shadow-sm">
            Apply Filters
          </Button> */}
        </div>
      </PopoverContent>
    </Popover>
  );
}
