import { cacheLife } from "next/cache";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RetroLink } from "@/components/ui/RetroButton";
import { PUBLIC_NAV, SERVICE_TABS } from "@/lib/constants/site";
import { FooterLogo } from "./FooterLogo";
import { FooterNewsletterForm } from "./FooterNewsletterForm";
import { FooterShutter } from "./FooterShutter";
import "./SiteFooter.css";

type FooterLink = { href: string; label: string };

/** Translation key (footer.navigation.<key>) of each PUBLIC_NAV entry. */
const NAV_KEYS = {
  "/": "home",
  "/services": "services",
  "/about": "about",
  "/contact": "contact",
} as const satisfies Record<(typeof PUBLIC_NAV)[number]["href"], string>;

// TODO(landing): give the HowItWorks and Faq sections these ids.
const HELP_LINKS = [
  { href: "/#comment-ca-marche", key: "howItWorks" },
  { href: "/#faq", key: "faq" },
  { href: "/contact", key: "contact" },
  { href: "/login", key: "agents" },
] as const;

const LEGAL_LINKS = [
  { href: "/legal/privacy", key: "privacy" },
  { href: "/legal/notice", key: "notice" },
] as const;

/** Current year, cached (cacheComponents forbids reading the clock during prerender). */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function LinkColumn({ id, title, links }: { id: string; title: string; links: readonly FooterLink[] }) {
  return (
    <nav className="site-footer__column" aria-labelledby={id}>
      <h2 id={id} className="site-footer__heading">
        {title}
      </h2>
      <ul className="site-footer__links">
        {links.map((l) => (
          <li key={l.href}>
            <RetroLink href={l.href} className="site-footer__link">
              {l.label}
            </RetroLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Public site footer: coloured shutter, pixel-revealed wordmark, four columns
 * (navigation, services, help, about + sign-up form) and a legal bar.
 * Design reproduced from sonywalkman.aiziza.com, with this app's colours and content.
 */

export function SiteFooter() {
  const t = useTranslations("footer");
  const brand = useTranslations("common")("brandFull");

  const navLinks = PUBLIC_NAV.map((l) => ({ href: l.href, label: t(`navigation.${NAV_KEYS[l.href]}`) }));
  const serviceLinks = SERVICE_TABS.map((s) => ({ href: `/services?tab=${s.id}`, label: t(`services.${s.id}`) }));
  const helpLinks = HELP_LINKS.map((l) => ({ href: l.href, label: t(`help.${l.key}`) }));

  return (
    <footer className="site-footer bg-[#6CB6F5]!">
      <FooterShutter />
      <div className="site-footer__body">
        <FooterLogo />

        <div className="site-footer__columns">
          <LinkColumn id="footer-navigation" title={t("navigation.title")} links={navLinks} />
          <LinkColumn id="footer-services" title={t("services.title")} links={serviceLinks} />
          <LinkColumn id="footer-help" title={t("help.title")} links={helpLinks} />

          <div className="site-footer__column site-footer__column--wide">
            <h2 className="site-footer__heading">{brand}</h2>
            <div className="site-footer__about">
              <p>{t("about.mission")}</p>
              <p>{t("about.newsletter")}</p>
            </div>
            <FooterNewsletterForm />
          </div>
        </div>

        <div className="site-footer__bottom">
          <ul className="site-footer__legal">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="site-footer__small-link">
                  {t(`legal.${l.key}`)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="site-footer__center-note">{t("independent")}</p>
          <p className="site-footer__copyright">{t.rich("copyright", { name: brand, year: () => <CopyrightYear /> })}</p>
        </div>
      </div>
    </footer>
  );
}
