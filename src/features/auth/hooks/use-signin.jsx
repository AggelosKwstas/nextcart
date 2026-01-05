"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { DEFAULT_AUTH_REDIRECT } from "@/constants/constants";

export function useSignIn() {
  const router = useRouter();
  const handleSignIn = async (data) => {
    try {
      const { error } = await signIn.email(data);

      if (error) {
        toast.error(error.message || "Something went wrong in Signin");
        return { sucess: false, error };
      }

      toast.success("Signin successful");
      router.push(DEFAULT_AUTH_REDIRECT);
    } catch (err) {
      toast.error(err.message || "Something went wrong in Signin");
      return { sucess: false, error: err };
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn.social({
        provider: "google",
        callbackURL: `http://localhost:3000/${DEFAULT_AUTH_REDIRECT}`,
      });
    } catch (err) {
      toast.error(err.message || "Something went wrong in Signin");
      return { sucess: false, error: err };
    }
  };

  return { handleSignIn, handleGoogleSignIn };
}
