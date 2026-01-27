import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { getCurrentUserId } from "@/lib/auth-utils";
import { getNotifications } from "@/actions";
import AppAlert from "@/components/app-alert";

export default async function AdminNotifications() {
  const userId = await getCurrentUserId();

  const { notifications } = await getNotifications(userId, "admin");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label="Admin Notifications"
        >
          <Bell className="h-4 w-4" />
          {notifications?.length > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1.5 -right-1.5 h-5 w-5 flex items-center justify-center p-0 text-[10px] border-2 border-background rounded-full"
            >
              {notifications?.length}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-100" align="end">
        <div className="p-4 text-center text-sm text-muted-foreground">
          {notifications?.length > 0
            ? notifications.map((notification) => (
                <div key={notification.id}>
                  <AppAlert
                    title={notification.title}
                    description={notification.message}
                    type={notification.type}
                  />
                </div>
              ))
            : "No notifications"}
        </div>
      </PopoverContent>
    </Popover>
  );
}
