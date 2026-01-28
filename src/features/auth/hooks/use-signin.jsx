"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";

export function useSignIn() {
  const router = useRouter();

  const handleSignIn = async (data) => {
    try {
      const { error } = await signIn.email(data);

      if (error) {
        toast.error(error.message || "Something went wrong in Signin");
        return { success: false, error };
      }

      toast.success("Signin successful");
      router.push("/auth/callback");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Something went wrong in Signin");
      return { success: false, error: err };
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/auth/callback",
      });
    } catch (err) {
      toast.error(err.message || "Something went wrong with Google Sign In");
    }
  };

  return { handleSignIn, handleGoogleSignIn };
}
