import BrandFilter from "@/features/client/catalog/components/filter-sidebar/brand-filter/brand-filter";
import SizeFilter from "@/features/client/catalog/components/filter-sidebar/size-filter/size-filter";
import CategoryFilter from "./category-filter/category-filter";
import ColorFilter from "./color-filter/color-filter";
import PriceFilter from "./price-filter/price-filter";
import { Button } from "@/components/ui/button";

export default function FilterSidebar({ categories }) {
  return (
    <div className="flex flex-col gap-4 mb-3">
      <h3 className="font-bold text-lg">Filters</h3>
      <Button variant="outline">Clear Filters</Button>
      <BrandFilter />
      <CategoryFilter categories={categories} />
      <SizeFilter />
      <ColorFilter />
      <PriceFilter />
    </div>
  );
}
