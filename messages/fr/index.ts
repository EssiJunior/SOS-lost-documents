/**
 * French messages (source of truth for the message shape). One JSON file per
 * namespace; register new files here and in ../en/index.ts.
 */
import metadata from "./metadata.json";
import common from "./common.json";
import notFound from "./not-found.json";
import header from "./header.json";
import theme from "./theme.json";
import locale from "./locale.json";
import footer from "./footer.json";
import documentTypes from "./document-types.json";
import notifications from "./notifications.json";
import landingHero from "./landing-hero.json";
import landingManifesto from "./landing-manifesto.json";
import landingRecent from "./landing-recent.json";
import landingProcess from "./landing-process.json";
import landingFaq from "./landing-faq.json";
import landingStats from "./landing-stats.json";
import landingCta from "./landing-cta.json";
import pages from "./pages.json";

const messages = {
  metadata,
  common,
  notFound,
  header,
  theme,
  locale,
  footer,
  documentTypes,
  notifications,
  landingHero,
  landingManifesto,
  landingRecent,
  landingProcess,
  landingFaq,
  landingStats,
  landingCta,
  pages,
};

export default messages;
