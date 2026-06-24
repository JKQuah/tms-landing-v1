export const runtime = 'edge';

import { FAQHeroSection } from "@/sections/faq/hero";
import { FAQCategoriesSection } from "@/sections/faq/categories";
import { FAQCTASection } from "@/sections/faq/cta";

export default function FAQPage() {
  return (
    <div className="pt-20">
      <FAQHeroSection />
      <FAQCategoriesSection />
      <FAQCTASection />
    </div>
  );
}
