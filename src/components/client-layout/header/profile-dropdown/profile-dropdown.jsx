"use client";

import { LogOut, User, Package, Heart } from "lucide-react";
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
import AppModal from "@/components/app-modal";
import Profile from "@/components/client-layout/header/profile-dropdown/profile";

export default function ProfileDropdown() {
  const { data: session } = useSession();
  const { isPending, handleLogout } = useSignOut();

  return (
    <>
      {isPending && <BackdropLoader />}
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
            <AppModal
              hideActionButtons={true}
              trigger={
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Button>
              }
            >
              <Profile />
            </AppModal>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Package className="mr-2 h-4 w-4" />
              <span>Orders</span>
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Heart className="mr-2 h-4 w-4" />
              <span>Favourites</span>
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign out</span>
            </Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
