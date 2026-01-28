"use client";

import {
  useState,
  createContext,
  useContext,
  useOptimistic,
  useTransition,
} from "react";
import { markNotificationAsRead } from "@/actions";

export const ClientNotificationsContext = createContext();

export const ClientNotificationsProvider = ({
  initialNotifications = [],
  children,
}) => {
  const [isPending, startTransition] = useTransition();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [optimisticNotifications, setOptimistic] = useOptimistic(
    notifications,
    (state, action) => {
      switch (action.type) {
        case "markAsRead":
          return state.map((n) =>
            n.id === action.id ? { ...n, read: true } : n,
          );
        default:
          return state;
      }
    },
  );

  const markAsRead = async (id) => {
    startTransition(async () => {
      setOptimistic({ type: "markAsRead", id });
      const res = await markNotificationAsRead(id);
      if (res.success) {
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
        );
      } else {
        throw new Error(res.error ?? "Failed to mark as read");
      }
    });
  };

  const addNotification = (notification) => {
    setNotifications((prev) => [...prev, notification]);
  };

  return (
    <ClientNotificationsContext.Provider
      value={{
        notifications: optimisticNotifications,
        addNotification,
        markAsRead,
        isPending,
      }}
    >
      {children}
    </ClientNotificationsContext.Provider>
  );
};

export const useClientNotificationsContext = () => {
  const context = useContext(ClientNotificationsContext);
  if (!context) {
    throw new Error(
      "useClientNotificationsContext must be used within a ClientNotificationsProvider",
    );
  }
  return context;
};
