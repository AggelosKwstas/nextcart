"use client";

import { useEffect } from "react";
import { pusherClient } from "@/lib/pusherClient";
import { useClientNotificationsContext } from "./notifications-context";
import { toast } from "sonner";

export default function ClientPusherListener({ userId }) {
  const { addNotification } = useClientNotificationsContext();

  useEffect(() => {
    const channel = pusherClient.subscribe(`client-${userId}`);

    channel.bind("order-status-updated", (data) => {
      console.log("Client received notification:", data);

      const status = data?.data?.type;

      switch (status) {
        case "PROCESSING":
          toast.info(data.message);
          break;
        case "SHIPPED":
        case "DELIVERED":
          toast.success(data.message);
          break;
        case "CANCELED":
          toast.error(data.message);
          break;
        default:
          toast.info(data.message);
          break;
      }

      if (data?.data) {
        addNotification(data.data);
      }
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, [addNotification, userId]);

  return null;
}
