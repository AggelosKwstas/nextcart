"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useClientCatalogFilters } from "@/features/client/catalog/hooks/use-client-catalog-filters";

export default function SortProducts() {
  const { sort, setSort } = useClientCatalogFilters();

  if (!sort) {
    setSort("newest");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" data-testid="sort-products">
          <ArrowUpDown />
          Sort Products
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="newest">
            Newest first
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">
            Oldest first
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="price_asc" data-testid="sort-price-asc">
            Price: Low to High
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="price_desc">
            Price: High to Low
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
