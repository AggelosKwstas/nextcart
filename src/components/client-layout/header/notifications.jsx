import { getCurrentUserId } from "@/lib/auth-utils";
import { getNotifications } from "@/actions";
import { ClientNotificationsProvider } from "@/components/client-layout/header/notifications-context";
import ClientNotificationsPopover from "@/components/client-layout/header/notifications-popover";
import ClientPusherListener from "@/components/client-layout/header/client-pusher-listener";

export default async function Notifications() {
  const userId = await getCurrentUserId();

  const { notifications } = await getNotifications(userId, "client");

  return (
    <ClientNotificationsProvider initialNotifications={notifications}>
      <ClientPusherListener userId={userId} />
      <ClientNotificationsPopover />
    </ClientNotificationsProvider>
  );
}
