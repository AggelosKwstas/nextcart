"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams, usePathname } from "next/navigation";

export default function ProductFooter({ currentPage, totalPages }) {
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const constructPageUrl = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-between p-3">
      <span className="text-muted-foreground text-sm">
        Page {currentPage} of {totalPages}
      </span>
      <div className="flex items-center gap-2">
        {hasPrevious ? (
          <Button variant="outline" asChild>
            <Link href={constructPageUrl(currentPage - 1)}>
              <ChevronLeft />
              Previous
            </Link>
          </Button>
        ) : (
          <Button variant="outline" disabled>
            <ChevronLeft />
            Previous
          </Button>
        )}

        {hasNext ? (
          <Button variant="outline" asChild>
            <Link href={constructPageUrl(currentPage + 1)}>
              Next
              <ChevronRight />
            </Link>
          </Button>
        ) : (
          <Button variant="outline" disabled>
            Next
            <ChevronRight />
          </Button>
        )}
      </div>
    </div>
  );
}
