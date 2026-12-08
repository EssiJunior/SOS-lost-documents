import { Hero } from "@/components/landing/hero";
import { QuickActions } from "@/components/landing/quick-actions";
import { HowItWorks } from "@/components/landing/how-it-works";
import { StatsStrip } from "@/components/landing/stats-strip";
import { DocumentTypesSection } from "@/components/landing/document-types";
import { TrustPrivacy } from "@/components/landing/trust-privacy";
import { Faq } from "@/components/landing/faq";
import { CtaBanner } from "@/components/landing/cta-banner";

/** Landing page: presents the service and routes users to each functionality. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <HowItWorks />
      <StatsStrip />
      <DocumentTypesSection />
      <TrustPrivacy />
      <Faq />
      <CtaBanner />
    </>
  );
}
