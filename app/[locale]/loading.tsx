import { useTranslations } from "next-intl";
import { Loader } from "@/components/ui/Loader";

/** Page loader: shown by Next.js while a route's content is loading (all routes). */
export default function Loading() {
  const t = useTranslations("common");
  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <Loader label={t("loading")} />
    </div>
  );
}
