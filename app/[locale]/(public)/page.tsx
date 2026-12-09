import { Spacer } from "@/components/ui/design";
import { Hero } from "@/components/landing/Hero";
import { Manifesto } from "@/components/landing/Manifesto";
import { RecentFinds } from "@/components/landing/RecentFinds";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Faq } from "@/components/landing/Faq";
import { StatsLedger } from "@/components/landing/StatsLedger";
import { CtaBanner } from "@/components/landing/CtaBanner";

/** Landing page: presents the service and routes users to each functionality. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Spacer variant="steps" />
      <Manifesto />
      <Spacer />
      <RecentFinds />
      <Spacer />
      <HowItWorks />
      <Spacer />
      <Faq />
      <Spacer />
      <StatsLedger />
      <Spacer />
      <CtaBanner />
    </>
  );
}
