import BrandTableSearch from "./brand-table-header/brand-table-search";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import BrandTableSort from "./brand-table-header/brand-table-sort";

export default function BrandTableHeader() {
  return (
    <div className="flex items-center justify-between">
      <BrandTableSearch />
      <div className="flex items-center gap-2">
        <Button>
          <FilePlus />
          Add Brand
        </Button>
        <BrandTableSort />
      </div>
    </div>
  );
}
