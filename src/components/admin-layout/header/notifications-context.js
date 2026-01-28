"use client";

import { createContext, useContext, useOptimistic, useTransition } from "react";
import { markNotificationAsRead } from "@/actions";

export const NotificationsContext = createContext();

export const NotificationsProvider = ({
  initialNotifications = [],
  children,
}) => {
  const [isPending, startTransition] = useTransition();
  const [notifications, setNotifications] = useOptimistic(
    initialNotifications,
    (state, action) => {
      switch (action.type) {
        case "markAsRead":
          return state.map((n) =>
            n.id === action.id ? { ...n, read: true } : n,
          );
        case "add":
          return [...state, action.notification];
        default:
          return state;
      }
    },
  );

  const markAsRead = async (notificationId) => {
    startTransition(async () => {
      setNotifications({ type: "markAsRead", id: notificationId });
      const res = await markNotificationAsRead(notificationId);
      if (!res.success) {
        throw new Error(res.error ?? "Failed to mark as read");
      }
    });
  };

  const addNotification = (notification) => {
    startTransition(() => {
      setNotifications({ type: "add", notification });
    });
  };

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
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
