"use client";

import { Toaster } from "@/components/ui/sonner";
import { NuqsAdapter } from "nuqs/adapters/next/app";

export function Providers({ children }) {
  return (
    <>
      <NuqsAdapter>
        {children}
        <Toaster richColors closeButton position="top-right" />
      </NuqsAdapter>
    </>
  );
}
