import { useTranslations } from "next-intl";
import { Eyebrow, Section, SplitHeader, TwoTone, type Hue } from "@/components/ui/design";
import { ProcessExplorer, type ProcessStep } from "./ProcessExplorer";
import type { ProcessStepId } from "./ProcessStack";

const LINKS = {
  lost: "/services?tab=lost",
  found: "/services?tab=found",
  track: "/services?tab=track",
  contact: "/contact",
  about: "/about",
} as const;

type LinkKey = keyof typeof LINKS;

/** The five steps, in order, with their hue and the pages they point to. */
const STEPS: { id: ProcessStepId; hue: Hue; links: LinkKey[] }[] = [
  { id: "declare", hue: "amber", links: ["lost", "track"] },
  { id: "report", hue: "mint", links: ["found", "about"] },
  { id: "match", hue: "signal", links: ["track", "lost"] },
  { id: "verify", hue: "violet", links: ["contact", "about"] },
  { id: "return", hue: "coral", links: ["track", "contact"] },
];

const ROWS = ["r1", "r2", "r3"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/** "How it works": the five steps of the service as an interactive stack. */
export function HowItWorks() {
  const t = useTranslations("landingProcess");

  const steps: ProcessStep[] = STEPS.map(({ id, hue, links }, index) => ({
    id,
    hue,
    name: t(`steps.${id}.name`),
    description: t(`steps.${id}.description`),
    position: t("stepOf", { current: pad(index + 1), total: pad(STEPS.length) }),
    demo: {
      title: t(`steps.${id}.demoTitle`),
      state: t(`steps.${id}.demoState`),
      rows: ROWS.map((row) => ({ key: t(`steps.${id}.rows.${row}.key`), value: t(`steps.${id}.rows.${row}.value`) })),
    },
    links: links.map((key) => ({ href: LINKS[key], label: t(`links.${key}`) })),
    measure: { label: t(`steps.${id}.measureLabel`), text: t(`steps.${id}.measureText`) },
  }));

  return (
    <Section id="comment-ca-marche" aria-labelledby="comment-ca-marche-title" className="scroll-mt-(--nav-height)">
      <SplitHeader
        id="comment-ca-marche-title"
        eyebrow={
          <Eyebrow tone="ink" hue="mint">
            {t("eyebrow")}
          </Eyebrow>
        }
        title={<TwoTone strong={t("titleStrong")} soft={t("titleSoft")} />}
        aside={<p>{t("aside")}</p>}
      />
      <div className="layout-grid">
        <ProcessExplorer
          className="col-span-full"
          steps={steps}
          labels={{ tablist: t("tablist"), pause: t("pause"), play: t("play"), links: t("linksLabel") }}
        />
      </div>
    </Section>
  );
}
