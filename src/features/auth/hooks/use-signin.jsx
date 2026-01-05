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
        return { sucess: false, error };
      }

      toast.success("Signin successful");
      router.push("/");
    } catch (err) {
      toast.error(err.message || "Something went wrong in Signin");
      return { sucess: false, error: err };
    }
  };

  return { handleSignIn };
}
