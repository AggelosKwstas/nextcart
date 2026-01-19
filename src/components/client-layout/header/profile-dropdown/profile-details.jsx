"use client";

import { useEffect, useState } from "react";
import { getAuthProvider } from "@/actions";
import { Spinner } from "@/components/ui/spinner";
import ProfileFields from "@/components/client-layout/header/profile-dropdown/profile-fields";

export default function ProfileDetails({ user }) {
  const [provider, setProvider] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      getAuthProvider(user.id).then((res) => {
        if (res.success) setProvider(res.provider);
        setIsLoading(false);
      });
    }
  }, [user?.id]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center">
        <Spinner />
      </div>
    );

  return provider !== "google" ? (
    <ProfileFields user={user} />
  ) : (
    <div className="space-y-2">
      <div className="w-full h-full border border-sidebar-border p-3 rounded-xl">
        <div className="flex gap-3 items-center justify-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="50"
            height="50"
            viewBox="0 0 48 48"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            ></path>
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            ></path>
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
          </svg>
          <h1 className="text-sm">
            You are logged in through your Google account.
          </h1>
        </div>
      </div>
      <h1 className="text-sm text-muted-foreground">
        If you want to change your password, you need to go to the Google page
        and follow the{" "}
        <a
          href="https://support.google.com/mail/answer/41078?hl=el&visit_id=639044297576802670-2771324160&rd=1"
          className="text-blue-400 hover:underline"
        >
          instructions
        </a>{" "}
        you will find there.
      </h1>
    </div>
  );
}
