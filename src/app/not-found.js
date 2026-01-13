import Link from "next/link";
import { getSession } from "@/lib/guards";

export default async function NotFound() {
  const session = await getSession();
  const userRole = session?.user?.role;
  const redirectUrl =
    userRole === "admin" ? "/admin/dashboard" : "/client/catalog";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-muted-foreground">Could not find requested resource</p>
      {session ? (
        <Link
          href={redirectUrl}
          className="mt-4 border border-zinc-200 px-4 py-2 rounded-lg hover:bg-zinc-50 transition-colors"
        >
          Return to {userRole === "admin" ? "dashboard" : "catalog"}
        </Link>
      ) : (
        <Link
          href="/login"
          className="mt-4 border border-zinc-200 px-4 py-2 rounded-lg hover:bg-zinc-50 transition-colors"
        >
          Return to login
        </Link>
      )}
    </div>
  );
}
