"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search, FilePlus, Funnel, ArrowUpDown, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTableLoading } from "../context/table-loader";
import {
  useQueryState,
  parseAsString,
  useQueryStates,
  parseAsInteger,
  parseAsArrayOf,
} from "nuqs";

const parsers = {
  inventory: parseAsString,
  status: parseAsString,
  brand: parseAsArrayOf(parseAsString),
  size: parseAsArrayOf(parseAsString),
  sort: parseAsString.withDefault("newest"),
  page: parseAsInteger.withDefault(1),
};

export default function ProductTableHeader({ totalItems, brands }) {
  const { isPending, startTransition } = useTableLoading();
  const [mounted, setMounted] = React.useState(false);
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const [query, setQuery] = useQueryState(
    "query",
    parseAsString.withDefault("").withOptions({
      shallow: false,
      throttleMs: 300,
      startTransition,
    })
  );

  const [filters, setFilters] = useQueryStates(parsers, {
    shallow: false,
    startTransition,
  });

  const handleFilterChange = (key, value) => {
    if (key === "brand" || key === "size") {
      setFilters((prev) => ({
        ...prev,
        [key]: prev[key]
          ? prev[key].includes(value)
            ? prev[key].length === 1
              ? null
              : prev[key].filter((v) => v !== value)
            : [...prev[key], value]
          : [value],
        page: 1,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [key]: prev[key] === value ? null : value,
        page: 1,
      }));
    }
  };

  const handleSortChange = (sortOrder) => {
    setFilters({ sort: sortOrder });
  };

  const addProduct = () => {
    console.log("Add product clicked", filters);
  };

  return (
    <div className="flex items-center justify-between">
      <InputGroup className="w-full max-w-xs">
        <InputGroupInput
          placeholder="Search products..."
          onChange={(e) => setQuery(e.target.value)}
          defaultValue={query}
        />
        <InputGroupAddon align="inline-start">
          {isPending ? <Loader2 className="animate-spin" /> : <Search />}
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          {totalItems} results
        </InputGroupAddon>
      </InputGroup>

      <div className="flex items-center gap-2">
        <Button onClick={addProduct}>
          <FilePlus />
          Add Product
        </Button>

        {mounted && (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Funnel />
                  Filter Products
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-bold border-b mb-1">
                  Brand
                </DropdownMenuLabel>
                {brands.map((brand) => (
                  <DropdownMenuCheckboxItem
                    key={brand}
                    checked={filters.brand?.includes(brand)}
                    onCheckedChange={() => handleFilterChange("brand", brand)}
                  >
                    {brand}
                  </DropdownMenuCheckboxItem>
                ))}
                <DropdownMenuLabel className="font-bold border-b mb-1">
                  Size
                </DropdownMenuLabel>
                {sizes.map((size) => (
                  <DropdownMenuCheckboxItem
                    key={size}
                    checked={filters.size?.includes(size)}
                    onCheckedChange={() => handleFilterChange("size", size)}
                  >
                    {size}
                  </DropdownMenuCheckboxItem>
                ))}
                <DropdownMenuLabel className="font-bold border-b mb-1">
                  Stock Level
                </DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={filters.inventory === "in_stock"}
                  onCheckedChange={() =>
                    handleFilterChange("inventory", "in_stock")
                  }
                >
                  In stock
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={filters.inventory === "low_stock"}
                  onCheckedChange={() =>
                    handleFilterChange("inventory", "low_stock")
                  }
                >
                  Low stock
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={filters.inventory === "out_of_stock"}
                  onCheckedChange={() =>
                    handleFilterChange("inventory", "out_of_stock")
                  }
                >
                  Out of stock
                </DropdownMenuCheckboxItem>

                <DropdownMenuSeparator />

                <DropdownMenuLabel className="font-bold border-b mb-1">
                  Availability
                </DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={filters.status === "active"}
                  onCheckedChange={() => handleFilterChange("status", "active")}
                >
                  Active only
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={filters.status === "archived"}
                  onCheckedChange={() =>
                    handleFilterChange("status", "archived")
                  }
                >
                  Archived only
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <ArrowUpDown />
                  Sort Products
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuRadioGroup
                  value={filters.sort}
                  onValueChange={handleSortChange}
                >
                  <DropdownMenuRadioItem value="newest">
                    Newest first
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="oldest">
                    Oldest first
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  );
}
