import { getCurrentUserId } from "@/lib/auth-utils";
import { getNotifications } from "@/actions";
import { NotificationsProvider } from "@/components/admin-layout/header/notifications-context";
import NotificationsPopover from "@/components/admin-layout/header/notifications-popover";
import PusherListener from "@/components/admin-layout/header/pusher-listener";

export default async function AdminNotifications() {
  const userId = await getCurrentUserId();

  const { notifications } = await getNotifications(userId, "admin");

  return (
    <NotificationsProvider initialNotifications={notifications}>
      <PusherListener />
      <NotificationsPopover />
    </NotificationsProvider>
  );
}
