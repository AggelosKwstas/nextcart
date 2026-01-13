"use client";

import React, {
  createContext,
  useContext,
  useOptimistic,
  useState,
} from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({
  initialCategories = [],
  initialAllCategories = [],
  children,
}) => {
  const [optimisticCategories, updateOptimistic] = useOptimistic(
    initialCategories,
    (state, action) => {
      switch (action.type) {
        case "delete":
          return state.filter((c) => c.id !== action.id);
        case "update":
          return state.map((c) =>
            c.id === action.id ? { ...c, ...action.data } : c
          );
        default:
          return state;
      }
    }
  );

  const [allCategories, setAllCategories] = useState(initialAllCategories);

  return (
    <CategoryContext.Provider
      value={{
        categories: optimisticCategories,
        updateOptimistic,
        allCategories,
        setAllCategories,
      }}
    >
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
