"use client";

import { useState } from "react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
} from "@/components/ui/command";

export default function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const renderResults = () => {
    return <CommandEmpty>No results found.</CommandEmpty>;
  };

  return (
    <div className="relative w-[400px]">
      <Command className="rounded-xl border border-sidebar-border overflow-visible">
        <CommandInput
          placeholder="Type to search products..."
          value={searchTerm}
          onValueChange={(val) => {
            setSearchTerm(val);
            if (val.length > 0) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />

        {isOpen && searchTerm.length > 0 && (
          <CommandList className="absolute top-full left-0 right-0 z-50 mt-2 rounded-md border bg-popover shadow-md overflow-hidden">
            {renderResults()}
          </CommandList>
        )}
      </Command>
    </div>
  );
}
