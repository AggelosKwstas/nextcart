"use client";

import { useEffect } from "react";
import { pusherClient } from "@/lib/pusherClient";
import { useNotificationsContext } from "./notifications-context";
import { toast } from "sonner";

export default function PusherListener() {
  const { addNotification } = useNotificationsContext();

  useEffect(() => {
    const channel = pusherClient.subscribe("admin");

    channel.bind("new-order-created", (data) => {
      console.log("Received:", data);
      toast.info(data.message);

      if (data?.data) {
        addNotification(data.data);
      }
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, [addNotification]);
}
