import { SidebarTrigger } from "@/components/ui/sidebar";
import Search from "@/components/admin-layout/header/search";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function Header() {
  return (
    <div className="w-full flex flex-col gap-2 pr-5 h-[85px] bg-sidebar sticky top-0 z-50">
      <div className="flex items-center justify-between h-full w-full">
        <SidebarTrigger />
        <Search />
        <Button size="icon">
          <Bell />
        </Button>
      </div>
    </div>
  );
}
