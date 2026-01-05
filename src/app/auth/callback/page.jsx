import { redirect } from "next/navigation";
import { getSession } from "@/lib/guards";

export default async function AuthCallbackPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const userRole = session.user?.role;

  if (userRole === "admin") {
    redirect("/admin/dashboard");
  } else {
    redirect("/client/dashboard");
  }
}
