"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQueryState, parseAsInteger } from "nuqs";
import { useTableLoading } from "@/features/admin/catalog/products/context/table-loader";

export default function ProductFooter({ currentPage, totalPages }) {
  const { startTransition } = useTableLoading();
  const [, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({
      shallow: false,
      startTransition,
    })
  );

  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <div className="flex items-center justify-between p-3">
      <span className="text-muted-foreground text-sm">
        Page {currentPage} of {totalPages}
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          disabled={!hasPrevious}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <ChevronLeft />
          Previous
        </Button>

        <Button
          variant="outline"
          disabled={!hasNext}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
