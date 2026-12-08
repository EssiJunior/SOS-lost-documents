import type { Session } from "@/types/user";

/**
 * Admin session management (encrypted, httpOnly cookie).
 * proxy.ts does an optimistic cookie check; the authoritative check is
 * verifySession() in the admin layout and in every admin server action.
 */
export const SESSION_COOKIE = "sos_admin_session";

export async function createSession(userId: string): Promise<void> {
  void userId;
  throw new Error("Not implemented");
}

export async function getSession(): Promise<Session | null> {
  throw new Error("Not implemented");
}

/** Returns the session or redirects to /login. */
export async function verifySession(): Promise<Session> {
  throw new Error("Not implemented");
}

export async function deleteSession(): Promise<void> {
  throw new Error("Not implemented");
}
