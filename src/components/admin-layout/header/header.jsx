import { Suspense } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import AdminNotifications from "./admin-notifications";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function Header() {
  return (
    <div className="w-full flex flex-col gap-2 pr-5 h-[85px] bg-sidebar sticky top-0 z-50">
      <div className="flex items-center justify-between h-full w-full">
        <SidebarTrigger />
        <Suspense
          fallback={
            <Button variant="outline" size="icon" disabled>
              <Bell className="h-4 w-4" />
            </Button>
          }
        >
          <AdminNotifications />
        </Suspense>
      </div>
    </div>
  );
}
