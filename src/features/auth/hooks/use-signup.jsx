"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp } from "@/lib/auth-client";

export function useSignup() {
  const router = useRouter();
  const handleSignup = async (data) => {
    try {
      const { error } = await signUp.email(data);

      if (error) {
        toast.error(error.message || "Something went wrong in Signup");
        return { sucess: false, error };
      }

      toast.success("Signup successful");
      router.push("/");
    } catch (err) {
      toast.error(err.message || "Something went wrong in Signup");
      return { sucess: false, error: err };
    }
  };

  return { handleSignup };
}
