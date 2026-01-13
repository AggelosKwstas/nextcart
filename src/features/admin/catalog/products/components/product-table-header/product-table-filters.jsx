import { Button } from "@/components/ui/button";
import { Funnel } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PRODUCT_SIZES } from "@/constants/constants";

export default function ProductTableFilters({
  filters,
  onFilterChange,
  brands,
}) {
  return (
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
            key={brand.id}
            checked={filters.brand?.includes(brand.name)}
            onCheckedChange={() => onFilterChange("brand", brand.name)}
          >
            {brand.name}
          </DropdownMenuCheckboxItem>
        ))}

        <DropdownMenuLabel className="font-bold border-b mb-1">
          Size
        </DropdownMenuLabel>
        {PRODUCT_SIZES.map((size) => (
          <DropdownMenuCheckboxItem
            key={size}
            checked={filters.size?.includes(size)}
            onCheckedChange={() => onFilterChange("size", size)}
          >
            {size}
          </DropdownMenuCheckboxItem>
        ))}

        <DropdownMenuLabel className="font-bold border-b mb-1">
          Stock Level
        </DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={filters.inventory === "in_stock"}
          onCheckedChange={() => onFilterChange("inventory", "in_stock")}
        >
          In stock
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={filters.inventory === "low_stock"}
          onCheckedChange={() => onFilterChange("inventory", "low_stock")}
        >
          Low stock
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={filters.inventory === "out_of_stock"}
          onCheckedChange={() => onFilterChange("inventory", "out_of_stock")}
        >
          Out of stock
        </DropdownMenuCheckboxItem>

        <DropdownMenuSeparator />

        <DropdownMenuLabel className="font-bold border-b mb-1">
          Availability
        </DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={filters.status === "active"}
          onCheckedChange={() => onFilterChange("status", "active")}
        >
          Active only
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={filters.status === "archived"}
          onCheckedChange={() => onFilterChange("status", "archived")}
        >
          Archived only
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
