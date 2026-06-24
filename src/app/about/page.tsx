export const runtime = 'edge';

import { AboutHeroSection } from "@/sections/about/hero";
import { MissionVisionSection } from "@/sections/about/mission-vision";
import { AboutStatsSection } from "@/sections/about/stats";
import { StorySection } from "@/sections/about/story";
import { ValuesSection } from "@/sections/about/values";
import { TeamSection } from "@/sections/about/team";
import { AboutCTASection } from "@/sections/about/cta";

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutHeroSection />
      <MissionVisionSection />
      <AboutStatsSection />
      <StorySection />
      <ValuesSection />
      <TeamSection />
      <AboutCTASection />
    </div>
  );
}
