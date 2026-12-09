import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Connexion administrateur" };

/** Admin login. On success -> /admin. No public sign-up: accounts are created by a superadmin. */
export default function LoginPage() {
  return (
    <>
      <h1 className="mb-4 text-secondary dark:text-primary">Espace administrateur</h1>
      <LoginForm />
    </>
  );
}
