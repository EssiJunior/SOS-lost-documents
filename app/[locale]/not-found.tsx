import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/design";

/** 404 for every route under [locale] (unknown paths land here via [...rest]). */
export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main id="main" className="flex flex-1 items-center">
      <div className="surface layout-grid w-full gap-y-6 py-24">
        <p className="t-mono-s col-span-full text-dim">404</p>
        <h1 className="t-display col-span-full">{t("title")}</h1>
        <p className="t-body col-span-full max-w-xl text-grey-5">{t("text")}</p>
        <div className="col-span-full">
          <ButtonLink href="/" arrow>
            {t("back")}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
