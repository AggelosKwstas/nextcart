import { NextResponse } from "next/server";
import { getSession } from "@/lib/guards";

export const authed = (handler) => {
  return async (req, context) => {
    try {
      const session = await getSession();

      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      return handler(req, { ...context, session, user: session.user });
    } catch (error) {
      console.error("Auth API Wrapper Error:", error);
      return NextResponse.json(
        { error: "Internal Server Error" },
        { status: 500 }
      );
    }
  };
};
