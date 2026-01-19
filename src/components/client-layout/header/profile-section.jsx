"use client";

import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/lib/auth-client";
import { useSignOut } from "@/hooks/use-sign-out";
import { BackdropLoader } from "@/components/BackdropLoader";
import CartDrawer from "./cart-drawer";

export default function ProfileSection({ cartItemsCount, userId }) {
  const { data: session } = useSession();
  const { isPending, handleLogout } = useSignOut();

  return (
    <>
      {isPending && <BackdropLoader />}
      <div className="flex items-center gap-3">
        <CartDrawer cartItemsCount={cartItemsCount} userId={userId} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src={session?.user?.image}
                  alt={session?.user?.name ?? "User"}
                />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {session?.user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <button className="flex items-center w-full">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </button>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <button
                className="flex items-center w-full"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign out</span>
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}
