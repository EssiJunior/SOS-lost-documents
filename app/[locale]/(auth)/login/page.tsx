import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/ui/design";
import { LoginForm } from "@/components/auth/LoginForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.login");
  return { title: t("metaTitle") };
}

/** Admin login. On success -> /admin. No public sign-up: accounts are created by a superadmin. */
export default function LoginPage() {
  const t = useTranslations("pages.login");
  return (
    <>
      <header className="mb-6 grid gap-4">
        <div>
          <Eyebrow hue="signal">{t("eyebrow")}</Eyebrow>
        </div>
        <h1 className="t-h3 text-ink">{t("title")}</h1>
        <p className="t-small text-grey-5">{t("lead")}</p>
      </header>
      <LoginForm />
    </>
  );
}
