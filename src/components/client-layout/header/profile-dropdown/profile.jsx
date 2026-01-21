"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSession } from "@/lib/auth-client";
import ProfileDetails from "./profile-details";
import AddressDetails from "./address-details";

export default function Profile() {
  const { data: session } = useSession();

  return (
    <div className="w-full h-full space-y-4">
      <div>
        <h1 className="text-2xl font-bold">My Details</h1>
        <p className="text-muted-foreground">View your profile details.</p>
      </div>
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
