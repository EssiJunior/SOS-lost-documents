import Link from "next/link";
import { cacheLife } from "next/cache";
import { RetroLink } from "@/components/ui/RetroButton";
import { PUBLIC_NAV, SERVICE_TABS, SITE } from "@/lib/constants/site";
import { FooterLogo } from "./FooterLogo";
import { FooterNewsletterForm } from "./FooterNewsletterForm";
import { FooterShutter } from "./FooterShutter";
import "./SiteFooter.css";

const SERVICE_LINKS = SERVICE_TABS.map((t) => ({ href: `/services?tab=${t.id}`, label: t.label }));

// TODO(landing): give the HowItWorks and Faq sections these ids.
const HELP_LINKS = [
  { href: "/#comment-ca-marche", label: "Comment ça marche" },
  { href: "/#faq", label: "Questions fréquentes" },
  { href: "/contact", label: "Nous contacter" },
  { href: "/login", label: "Espace agents" },
];

const LEGAL_LINKS = [
  { href: "/legal/privacy", label: "Politique de confidentialité" },
  { href: "/legal/notice", label: "Mentions légales" },
];

/** Current year, cached (cacheComponents forbids reading the clock during prerender). */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function LinkColumn({ id, title, links }: { id: string; title: string; links: readonly { href: string; label: string }[] }) {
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
  return (
    <footer className="site-footer">
      <FooterShutter />
      <div className="site-footer__body">
        <FooterLogo />

        <div className="site-footer__columns">
          <LinkColumn id="footer-navigation" title="Navigation" links={PUBLIC_NAV} />
          <LinkColumn id="footer-services" title="Services" links={SERVICE_LINKS} />
          <LinkColumn id="footer-help" title="Aide" links={HELP_LINKS} />

          <div className="site-footer__column site-footer__column--wide">
            <h2 className="site-footer__heading">{SITE.name}</h2>
            <div className="site-footer__about">
              <p>Déclarez une pièce perdue ou retrouvée : nous rapprochons les déclarations pour aider chacun à récupérer ses documents.</p>
              <p>Recevez nos actualités et nos conseils pour protéger vos documents. Inscrivez-vous ci-dessous.</p>
            </div>
            <FooterNewsletterForm />
          </div>
        </div>

        <div className="site-footer__bottom">
          <ul className="site-footer__legal">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="site-footer__small-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="site-footer__center-note">Service indépendant, non connecté aux fichiers officiels de l&apos;État.</p>
          <p className="site-footer__copyright">
            © <CopyrightYear /> {SITE.name} - Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
