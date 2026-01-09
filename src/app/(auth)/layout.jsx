"use client";

import { useSession } from "@/lib/auth-client";
import { BackdropLoader } from "@/components/BackdropLoader";
import Image from "next/image";

export default function AuthLayout({ children }) {
  const { isPending } = useSession();
  if (isPending) return <BackdropLoader />;

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm space-y-7">
        <div className="flex items-center justify-center">
          <div className="flex items-center">
            <Image
              src="/icon.png"
              alt="Logo"
              width={120}
              height={120}
              loading="eager"
            />
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
