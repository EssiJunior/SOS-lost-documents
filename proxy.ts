import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/session";

/**
 * Optimistic guard for /admin: redirect to /login when no session cookie.
 * Not a security boundary — see verifySession() in lib/auth/session.ts.
 * TODO: enable once login is implemented (currently lets everything through).
 */
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE);
  void hasSession;
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
