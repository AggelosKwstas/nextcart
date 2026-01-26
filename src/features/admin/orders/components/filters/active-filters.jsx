"use client";

import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderFilters } from "../../hooks/use-order-filters";

export default function ActiveFilters() {
  const { filters, clearFilter } = useOrderFilters();
  const { status, fromDate, toDate, minPrice, maxPrice } = filters;

  const hasStatus = status.length > 0;
  const hasDate = fromDate && toDate;
  const hasTotal = minPrice > 0 || maxPrice < 1000;

  if (!hasStatus && !hasDate && !hasTotal) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {hasStatus && (
        <Badge variant="secondary" className="flex items-center gap-2">
          <span>Status: {status.join(", ").toLowerCase()}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4"
            onClick={() => clearFilter("status")}
          >
            <X />
          </Button>
        </Badge>
      )}

      {hasDate && (
        <Badge variant="secondary" className="flex items-center gap-2">
          <span>
            {new Date(fromDate).toLocaleDateString()} –{" "}
            {new Date(toDate).toLocaleDateString()}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4"
            onClick={() => {
              clearFilter("fromDate");
              clearFilter("toDate");
            }}
          >
            <X />
          </Button>
        </Badge>
      )}

      {hasTotal && (
        <Badge variant="secondary" className="flex items-center gap-2">
          <span>
            €{minPrice} – €{maxPrice}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4"
            onClick={() => {
              clearFilter("minPrice");
              clearFilter("maxPrice");
            }}
          >
            <X />
          </Button>
        </Badge>
      )}
    </div>
  );
}
