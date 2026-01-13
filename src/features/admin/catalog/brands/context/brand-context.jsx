"use client";

import { createContext, useContext } from "react";

const BrandContext = createContext();

export function BrandProvider({ children, initialBrands }) {
  return (
    <BrandContext.Provider value={{ brands: initialBrands }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrandContext() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error("useBrandContext must be used within a BrandProvider");
  }
  return context;
}
