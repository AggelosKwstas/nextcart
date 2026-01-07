import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "@/lib/auth";
import {
  DEFAULT_UNAUTH_REDIRECT,
  PROTECTED_ROUTES,
  AUTH_ROUTES,
  ADMIN_DASHBOARD,
  CLIENT_DASHBOARD,
  ROLES,
} from "@/constants/constants";

export async function proxy(request) {
  const sessionCookie = getSessionCookie(request);
  const { pathname } = request.nextUrl;

  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !sessionCookie) {
    return NextResponse.redirect(new URL(DEFAULT_UNAUTH_REDIRECT, request.url));
  }

  if (isAuthRoute && sessionCookie) {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (session?.user) {
      const redirectUrl =
        session.user.role === ROLES.ADMIN ? ADMIN_DASHBOARD : CLIENT_DASHBOARD;
      console.log("debugging url: ");
      console.log(redirectUrl);
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
