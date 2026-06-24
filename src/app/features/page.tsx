export const runtime = 'edge';

import { FeaturesHeroSection } from "@/sections/features/hero";
import { FeatureArticlesSection } from "@/sections/features/articles";
import { AddonsSection } from "@/sections/features/addons";
import { FeaturesCTASection } from "@/sections/features/cta";

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      <FeaturesHeroSection />
      <FeatureArticlesSection />
      <AddonsSection />
      <FeaturesCTASection />
    </div>
  );
}
