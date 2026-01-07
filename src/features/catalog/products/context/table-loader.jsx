"use client";
import { useTransition, createContext, useContext } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const TableLoadingContext = createContext({
  isPending: false,
  startTransition: () => {},
});

export const useTableLoading = () => useContext(TableLoadingContext);

export default function TableLoader({ children }) {
  const [isPending, startTransition] = useTransition();

  return (
    <TableLoadingContext.Provider value={{ isPending, startTransition }}>
      <div className="relative">
        <div
          className={cn(
            "transition-opacity duration-200",
            isPending ? "opacity-50 pointer-events-none" : "opacity-100"
          )}
        >
          {children}
        </div>

        {isPending && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/5 rounded-md">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        )}
      </div>
    </TableLoadingContext.Provider>
  );
}
