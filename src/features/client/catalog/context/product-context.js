"use client";

import React, { createContext, useContext } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ initialProducts, children }) => {
  return (
    <ProductContext.Provider value={{ clientProducts: initialProducts }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return context;
};
