"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSession } from "@/lib/auth-client";
import ProfileDetails from "./profile-details";
import AddressDetails from "./address-details";

export default function Profile() {
  const { data: session } = useSession();

  return (
    <div className="w-full h-full space-y-4">
      <Tabs defaultValue="account" className="flex justify-cente">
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
    </div>
  );
}
