import React, { useState } from "react";
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  CircleQuestionMark,
  ChevronsUpDownIcon,
  User,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { BackdropLoader } from "@/components/BackdropLoader";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import { useSession } from "@/lib/auth-client";
import { DEFAULT_UNAUTH_REDIRECT } from "@/constants/constants";

const AppSidebarFooter = () => {
  const [isLoading, setIsLoading] = useState(false);

  const { data: session } = useSession();

  const router = useRouter();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await signOut();
      router.push(DEFAULT_UNAUTH_REDIRECT);
      toast.success("Logout successful");
    } catch (error) {
      toast.error("Logout failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && <BackdropLoader />}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className="
                    px-1 py-7
                    "
                >
                  <div className="flex items-center gap-2 py-1.5">
                    <Avatar>
                      <AvatarImage
                        src={session?.user?.image}
                        alt={session?.user?.name}
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {session?.user?.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col justify-center items-start">
                      <p className="text-md text-primary font-bold">
                        {session?.user?.name}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {session?.user?.email}
                      </p>
                    </div>
                  </div>
                  <ChevronsUpDownIcon className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" className="w-auto mb-2">
                <div className="flex items-center gap-2 px-1 py-1.5">
                  <Avatar>
                    <AvatarImage
                      src={session?.user?.image}
                      alt={session?.user?.name}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {session?.user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col justify-center items-start">
                    <p className="text-md text-primary font-bold">
                      {session?.user?.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {session?.user?.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <button className="flex items-center w-full">
                    <User className="mr-2 h-4 w-4" />
                    <span>Account</span>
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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
};

export default AppSidebarFooter;
