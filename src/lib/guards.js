import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

export async function assertAdminRole() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const userRole = session.user?.role;

  if (userRole !== "admin") {
    redirect("/client/dashboard?reason=insufficient-role");
  }

  return session;
}
// TODO add it in future actions/queries
export function withAdminAuth(action) {
  return async (...args) => {
    const session = await getSession();

    if (!session || session.user?.role !== "admin") {
      throw new Error("Unauthorized");
    }

    return action(...args);
  };
}
