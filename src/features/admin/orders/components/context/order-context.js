"use client";

import React, { createContext, useContext, useOptimistic } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ orders = [], children }) => {
  const [optimisticOrders, updateOptimistic] = useOptimistic(
    orders,
    (state, action) => {
      switch (action.type) {
        case "delete":
          return state.filter((o) => o.id !== action.id);
        case "update":
          return state.map((o) =>
            o.id === action.id ? { ...o, ...action.data } : o,
          );
        default:
          return state;
      }
    },
  );

  return (
    <OrderContext.Provider
      value={{
        orders: optimisticOrders,
        updateOptimistic,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrderContext = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrderContext must be used within a OrderProvider");
  }
  return context;
};
