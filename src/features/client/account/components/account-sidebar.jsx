"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ACCOUNT_LINKS } from "@/features/client/catalog/contant";
import { useSignOut } from "@/hooks/use-sign-out";
import { LogOut } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function AccountSidebar() {
  const pathname = usePathname();
  const { isPending, handleLogout } = useSignOut();

  return (
    <>
      <nav className="flex flex-col gap-1 min-w-[200px] h-full min-h-[300px]">
        <h2 className="text-lg font-semibold mb-3 px-3">My Account</h2>

        {ACCOUNT_LINKS.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Button
              key={link.href}
              variant={isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                isActive && "bg-secondary font-medium",
              )}
              asChild
            >
              <Link href={link.href}>
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            </Button>
          );
        })}

        <div className="flex-1" />

        <Button
          className="w-full justify-start gap-3"
          variant="destructive"
          onClick={handleLogout}
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              Logging out...
            </>
          ) : (
            <>
              <LogOut className="h-4 w-4" />
              Logout
            </>
          )}
        </Button>
      </nav>
    </>
  );
}
