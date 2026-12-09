/** Site-wide constants and navigation definitions. UI copy is in French. */
export const SITE = {
  name: "SOS-Pièces Égarées",
  tagline: "Déclarer, rechercher et retrouver vos pièces perdues",
} as const;

export const PUBLIC_NAV = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Déclarer / Rechercher" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export const ADMIN_NAV = [
  { href: "/admin", label: "Vue d'ensemble" },
  { href: "/admin/declarations", label: "Déclarations" },
  { href: "/admin/matches", label: "Rapprochements" },
  { href: "/admin/restitutions", label: "Restitutions" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/users", label: "Utilisateurs" },
  { href: "/admin/settings", label: "Paramètres" },
] as const;

/** Tabs of the main functional page (/services?tab=...). */
export const SERVICE_TABS = [
  { id: "lost", label: "Déclarer une perte" },
  { id: "found", label: "Déclarer une pièce retrouvée" },
  { id: "track", label: "Suivre mon dossier" },
] as const;
export type ServiceTab = (typeof SERVICE_TABS)[number]["id"];

/**
 * Public header links. Labels are translation keys in messages/<locale>/header.json
 * (header.nav.<key>); hrefs are locale-free (the i18n Link adds the prefix).
 */
export const HEADER_NAV = [
  { key: "services", href: "/services" },
  { key: "track", href: "/services?tab=track" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
  { key: "agents", href: "/login" },
] as const;
export type HeaderNavKey = (typeof HEADER_NAV)[number]["key"];
