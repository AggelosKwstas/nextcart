import Link from "next/link";
import { getSession } from "@/lib/guards";

export default async function NotFound() {
  const session = await getSession();
  const userRole = session?.user?.role;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-muted-foreground">Could not find requested resource</p>
      {session ? (
        <Link
          href={`/${userRole}/dashboard`}
          className="mt-4 border border-zinc-200 px-4 py-2 rounded-lg hover:bg-zinc-50 transition-colors"
        >
          Return to dashboard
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
