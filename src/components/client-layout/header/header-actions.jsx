import { Suspense } from "react";
import CartDrawer from "./cart-drawer";
import ProfileDropdown from "./profile-dropdown/profile-dropdown";
import Notifications from "./notifications";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function HeaderActions({ cartItemsCount, userId }) {
  return (
    <div className="flex items-center gap-3">
      <Suspense
        fallback={
          <Button variant="outline" size="icon" disabled>
            <Bell className="h-4 w-4" />
          </Button>
        }
      >
        <Notifications />
      </Suspense>
      <CartDrawer cartItemsCount={cartItemsCount} userId={userId} />
      <ProfileDropdown />
    </div>
  );
}
