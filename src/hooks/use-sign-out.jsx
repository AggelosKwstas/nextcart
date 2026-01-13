import { signOut } from "@/lib/auth-client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_UNAUTH_REDIRECT } from "@/constants/constants";

export function useSignOut() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      startTransition(async () => {
        await signOut();
        router.push(DEFAULT_UNAUTH_REDIRECT);
        toast.success("Logout successful");
      });
    } catch (error) {
      toast.error("Logout failed:", error);
    }
  };

  return {
    isPending,
    handleLogout,
  };
}
