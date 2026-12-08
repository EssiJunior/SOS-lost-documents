import type { AdminUser } from "@/types/user";

export async function getUserByEmail(email: string): Promise<AdminUser | null> {
  void email;
  throw new Error("Not implemented");
}

export async function listUsers(): Promise<AdminUser[]> {
  throw new Error("Not implemented");
}
