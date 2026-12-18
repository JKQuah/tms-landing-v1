export const runtime = 'edge';

import { HeroSection } from "@/sections/home/hero";
import { MarqueeSection } from "@/sections/home/marquee";
import { PillarsSection } from "@/sections/home/pillars";
import { ClosingSection } from "@/sections/home/closing";
import { UpdatesSection } from "@/sections/home/updates";
import { StatsSection } from "@/sections/home/stats";
import { HowItWorksSection } from "@/sections/home/how-it-works";
import { ShowcaseSection } from "@/sections/home/showcase";
import { PlatformInActionSection } from "@/sections/home/platform-in-action";
import { UseCasesSection } from "@/sections/home/use-cases";
import { FeaturesSection } from "@/sections/home/features";
import { TrustBadgesSection } from "@/sections/home/trust-badges";
import { TestimonialsSection } from "@/sections/home/testimonials";
import { PhotoTrustSection } from "@/sections/home/photo-trust";
import { CTASection } from "@/sections/home/cta";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <MarqueeSection />
      <PillarsSection />
      {/* <StatsSection /> */}
      <HowItWorksSection />
      {/* <ShowcaseSection /> */}
      {/* <PlatformInActionSection /> */}
      <FeaturesSection />
      {/* <UseCasesSection /> */}
      {/* <TrustBadgesSection /> */}
      <TestimonialsSection />
      <PhotoTrustSection />
      {/* <CTASection /> */}
      <UpdatesSection />
      <ClosingSection />
    </div>
  );
}
