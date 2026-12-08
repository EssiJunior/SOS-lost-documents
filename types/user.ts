export type AdminRole = "superadmin" | "agent";

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

export interface Session {
  userId: string;
  role: AdminRole;
  expiresAt: string;
}
