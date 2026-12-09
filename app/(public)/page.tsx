import { Hero } from "@/components/landing/Hero";
import { QuickActions } from "@/components/landing/QuickActions";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { DocumentTypesSection } from "@/components/landing/DocumentTypesSection";
import { TrustPrivacy } from "@/components/landing/TrustPrivacy";
import { Faq } from "@/components/landing/Faq";
import { CtaBanner } from "@/components/landing/CtaBanner";
import { NotificationDemo } from "@/components/ui/notifications/NotificationDemo";

/** Landing page: presents the service and routes users to each functionality. */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* TEMPORARY: notification preview, remove with NotificationDemo.tsx */}
      <NotificationDemo />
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
