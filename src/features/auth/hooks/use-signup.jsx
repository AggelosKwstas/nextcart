"use client";

import { toast } from "sonner";
import { signUp } from "@/lib/auth-client";
import { DEFAULT_UNAUTH_REDIRECT } from "@/constants/constants";

export function useSignup() {
  const handleSignup = async (data) => {
    try {
      const { error } = await signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
        callbackURL: DEFAULT_UNAUTH_REDIRECT,
      });

      if (error) {
        toast.error(error.message || "Something went wrong during signup");
        return { success: false, error };
      }

      toast.success("Check your email for a verification link!");
    } catch (err) {
      toast.error(err.message || "Something went wrong during signup");
      return { success: false, error: err };
    }
  };

  return { handleSignup };
}
