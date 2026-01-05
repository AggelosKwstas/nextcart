"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { DEFAULT_UNAUTH_REDIRECT } from "@/constants/constants";
import { BackdropLoader } from "@/components/BackdropLoader";
import { AccessDeniedToast } from "@/components/auth/access-denied-toast";

export default function ClientDashboardPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await signOut();
      router.push(DEFAULT_UNAUTH_REDIRECT);
      toast.success("Logout successful");
    } catch (error) {
      toast.error("Logout failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AccessDeniedToast />
      {isLoading && <BackdropLoader />}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Client Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome, {session?.user?.name || "User"}!
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>
    </>
  );
}
