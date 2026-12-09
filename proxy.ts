import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { SESSION_COOKIE } from "@/lib/auth/session";

const intl = createMiddleware(routing);

/**
 * 1. Locale routing (next-intl): detects the language, redirects or rewrites
 *    to /[locale]/... (French stays unprefixed).
 * 2. Optimistic guard for /admin: redirect to /login when no session cookie.
 *    Not a security boundary — see verifySession() in lib/auth/session.ts.
 *    TODO: enable once login is implemented (currently lets everything through).
 */
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE);
  void hasSession;
  return intl(request);
}

export const config = {
  // Everything except API routes, Next internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
