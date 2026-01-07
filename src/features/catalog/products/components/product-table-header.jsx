"use client";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search, FilePlus, Funnel, ArrowUpDown } from "lucide-react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTableLoading } from "../context/table-loader";
import { Loader2 } from "lucide-react";

export default function ProductTableHeader({ totalItems }) {
  const urlParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(urlParams);
  const { replace } = useRouter();
  const { isPending, startTransition } = useTableLoading();

  const handleSearch = useDebouncedCallback((term) => {
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }

    params.set("page", "1");

    startTransition(() => {
      replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }, 300);

  const handleSort = (sortOrder) => {
    if (sortOrder) {
      params.set("sort", sortOrder);
    } else {
      params.delete("sort");
    }
    startTransition(() => {
      replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  const handleFilter = (key, value) => {
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1");
    startTransition(() => {
      replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className="flex items-center justify-between">
      <InputGroup className="w-full max-w-xs">
        <InputGroupInput
          placeholder="Search products..."
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={urlParams.get("query")?.toString()}
        />
        <InputGroupAddon align="inline-start">
          {isPending ? <Loader2 className="animate-spin" /> : <Search />}
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          {totalItems} results
        </InputGroupAddon>
      </InputGroup>
      <div className="flex items-center gap-2">
        <Button>
          <FilePlus />
          Add Product
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Funnel />
              Filter Products
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleFilter("inventory", null)}>
              All stock
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleFilter("inventory", "in_stock")}
            >
              In stock
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleFilter("inventory", "low_stock")}
            >
              Low stock
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleFilter("inventory", "out_of_stock")}
            >
              Out of stock
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <ArrowUpDown />
              Sort Products
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleSort("newest")}>
              Newest first
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleSort("oldest")}>
              Oldest first
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
