import { Link } from "@/i18n/navigation";
import "./RetroButton.css";

/** Inner layers shared by the link and button variants. */
function Layers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="sos-retro__bg" />
      <span className="sos-retro__fill sos-retro__fill--first" />
      <span className="sos-retro__fill sos-retro__fill--second" />
      <span className="sos-retro__text">{children}</span>
    </>
  );
}

type LinkProps = { href: string; className?: string; children: React.ReactNode; external?: boolean };

/**
 * Retro pill link. Theme it with --retro-* custom properties on a class
 * (see components/layout/footer/SiteFooter.css). External links open in a new tab.
 */
export function RetroLink({ href, className = "", children, external }: LinkProps) {
  const cls = `sos-retro ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        <Layers>
          {children}
          <span className="sr-only"> (ouvre un nouvel onglet)</span>
        </Layers>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <Layers>{children}</Layers>
    </Link>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

/** Retro pill button (same look as RetroLink). */
export function RetroButton({ className = "", children, ...props }: ButtonProps) {
  return (
    <button className={`sos-retro ${className}`} {...props}>
      <Layers>{children}</Layers>
    </button>
  );
}
