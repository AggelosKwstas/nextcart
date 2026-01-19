"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useSignOut } from "@/hooks/use-sign-out";
import { useSession } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";
import ProfileDetails from "./profile-details";
import AddressDetails from "./address-details";

export default function Profile() {
  const { isPending, handleLogout } = useSignOut();
  const { data: session } = useSession();

  return (
    <div className="w-full h-full space-y-4">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Profile Details</TabsTrigger>
          <TabsTrigger value="orders">Adress Details</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <ProfileDetails user={session?.user} />
        </TabsContent>
        <TabsContent value="orders">
          <AddressDetails userId={session?.user?.id} />
        </TabsContent>
      </Tabs>
      <Button
        className="w-full"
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
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </>
        )}
      </Button>
    </div>
  );
}
