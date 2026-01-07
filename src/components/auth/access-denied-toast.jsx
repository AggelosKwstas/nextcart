"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { BackdropLoader } from "@/components/BackdropLoader";

function AccessDeniedToastInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const reason = searchParams.get("reason");

  useEffect(() => {
    if (reason === "insufficient-role") {
      toast.error(
        "Access Denied: You don't have permission to access that page."
      );

      setTimeout(() => {
        router.replace("/client/dashboard");
      }, 100);
    }
  }, [reason, router]);

  return null;
}

export function AccessDeniedToast() {
  return (
    <Suspense fallback={<BackdropLoader />}>
      <AccessDeniedToastInner />
    </Suspense>
  );
}
