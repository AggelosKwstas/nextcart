"use client";

import React, { createContext, useContext } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ initialCategories, children }) => {
  return (
    <CategoryContext.Provider value={{ clientCategories: initialCategories }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategoryContext = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error(
      "useCategoryContext must be used within a CategoryProvider"
    );
  }
  return context;
};
