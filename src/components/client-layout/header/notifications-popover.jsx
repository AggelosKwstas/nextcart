"use client";

import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import AppAlert from "@/components/app-alert";
import { useClientNotificationsContext } from "@/components/client-layout/header/notifications-context";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ClientNotificationsPopover() {
  const { notifications, markAsRead, isPending } =
    useClientNotificationsContext();

  const allNotis = notifications || [];
  const unreadNotifications = allNotis.filter((n) => !n.read);
  const readNotifications = allNotis.filter((n) => n.read);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadNotifications?.length > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1.5 -right-1.5 h-5 w-5 flex items-center justify-center p-0 text-[10px] border-2 border-background rounded-full"
            >
              {unreadNotifications?.length}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-120 p-0" align="end">
        <Tabs defaultValue="new" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="new">
              New ({unreadNotifications?.length})
            </TabsTrigger>
            <TabsTrigger value="read">
              Read ({readNotifications?.length})
            </TabsTrigger>
          </TabsList>
          <div className="p-4 text-center text-sm text-muted-foreground max-h-[300px] overflow-y-auto">
            <TabsContent value="new" className="mt-0 flex flex-col gap-2">
              {unreadNotifications?.length > 0
                ? unreadNotifications.map((notification) => (
                    <div key={notification.id} className="text-left">
                      <AppAlert
                        title={notification.title}
                        description={notification.message}
                        type={notification.type}
                        isUnread={true}
                        onClick={(e) => {
                          e.preventDefault();
                          markAsRead(notification.id);
                        }}
                        isLoading={isPending}
                      />
                    </div>
                  ))
                : "No new notifications"}
            </TabsContent>
            <TabsContent value="read" className="mt-0 flex flex-col gap-2">
              {readNotifications?.length > 0
                ? readNotifications.map((notification) => (
                    <div key={notification.id} className="text-left">
                      <AppAlert
                        title={notification.title}
                        description={notification.message}
                        type={notification.type}
                        isUnread={false}
                      />
                    </div>
                  ))
                : "No read notifications"}
            </TabsContent>
          </div>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
