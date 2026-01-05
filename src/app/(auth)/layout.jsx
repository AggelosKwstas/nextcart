"use client";

import { useSession } from "@/lib/auth-client";
import { BackdropLoader } from "@/components/BackdropLoader";

export default function AuthLayout({ children }) {
  const { isPending } = useSession();
  if (isPending) return <BackdropLoader />;

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
