"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  mainNavItems,
  managementNavItems,
  settingsNavItems,
  isPathActive,
} from "@/config/sidebar-config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import AppSidebarFooter from "@/components/admin-layout/sidebar/app-sidebar-footer";
import { ChevronRight } from "lucide-react";

function NavItem({ item, pathname }) {
  const isActive = item.subItems ? false : isPathActive(pathname, item.url);

  if (item.subItems) {
    const isSubActive = item.subItems.some((sub) =>
      isPathActive(pathname, sub.url)
    );

    return (
      <Collapsible defaultOpen={isSubActive} className="group/collapsible">
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton isActive={isActive}>
              <item.icon className="size-4" />
              <span>{item.title}</span>
              <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.subItems.map((subItem) => (
                <SidebarMenuSubItem key={subItem.title}>
                  <SidebarMenuSubButton
                    asChild
                    isActive={isPathActive(pathname, subItem.url)}
                  >
                    <Link href={subItem.url}>
                      <span>{subItem.title}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive}>
        <Link href={item.url}>
          <item.icon className="size-4" />
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function NavGroup({ label, items, pathname }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="space-y-1">
          {items.map((item) => (
            <NavItem key={item.title} item={item} pathname={pathname} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r-none">
      <SidebarHeader>
        <div className="flex items-center justify-center">
          <div className="flex items-center py-1.5">
            <Image
              src="/icon.png"
              alt="Logo"
              width={80}
              height={80}
              loading="eager"
            />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup label="Main" items={mainNavItems} pathname={pathname} />
        <NavGroup
          label="Management"
          items={managementNavItems}
          pathname={pathname}
        />
        <NavGroup
          label="Settings"
          items={settingsNavItems}
          pathname={pathname}
        />
      </SidebarContent>
      <AppSidebarFooter />
    </Sidebar>
  );
}
