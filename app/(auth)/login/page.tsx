import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Connexion administrateur" };

/** Admin login. On success -> /admin. No public sign-up: accounts are created by a superadmin. */
export default function LoginPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-brand">Espace administrateur</h1>
      <LoginForm />
    </>
  );
}
