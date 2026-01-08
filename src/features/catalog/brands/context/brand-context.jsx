"use client";

import { createContext, useContext, useState } from "react";

const BrandContext = createContext();

export function BrandProvider({ children, initialBrands }) {
  const [brands] = useState(initialBrands);

  return (
    <BrandContext.Provider value={{ brands }}>{children}</BrandContext.Provider>
  );
}

export function useBrandContext() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error("useBrandContext must be used within a BrandProvider");
  }
  return context;
}
