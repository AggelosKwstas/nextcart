"use client";

import {
  useState,
  createContext,
  useContext,
  useOptimistic,
  useTransition,
} from "react";
import { markNotificationAsRead } from "@/actions";

export const NotificationsContext = createContext();

export const NotificationsProvider = ({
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
    <NotificationsContext.Provider
      value={{
        notifications: optimisticNotifications,
        addNotification,
        markAsRead,
        isPending,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotificationsContext = () => {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error(
      "useNotificationsContext must be used within a NotificationsProvider",
    );
  }
  return context;
};
