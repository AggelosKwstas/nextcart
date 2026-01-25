"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { useOrderFilters } from "../hooks/use-order-filters";

export function OrderTableSort() {
  const { sort, setSort } = useOrderFilters();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-2">
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span>Sort Orders</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuLabel className="text-[10px] font-normal text-muted-foreground uppercase py-1">
            Date
          </DropdownMenuLabel>
          <DropdownMenuRadioItem value="newest">
            Newest first
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">
            Oldest first
          </DropdownMenuRadioItem>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10px] font-normal text-muted-foreground uppercase py-1">
            Order ID
          </DropdownMenuLabel>
          <DropdownMenuRadioItem value="id-asc">ID (A-Z)</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="id-desc">
            ID (Z-A)
          </DropdownMenuRadioItem>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10px] font-normal text-muted-foreground uppercase py-1">
            Customer
          </DropdownMenuLabel>
          <DropdownMenuRadioItem value="email-asc">
            Email (A-Z)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="email-desc">
            Email (Z-A)
          </DropdownMenuRadioItem>

          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10px] font-normal text-muted-foreground uppercase py-1">
            Value & Items
          </DropdownMenuLabel>
          <DropdownMenuRadioItem value="total-desc">
            Total (High to Low)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="total-asc">
            Total (Low to High)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="items-desc">
            Most Items
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="items-asc">
            Least Items
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
