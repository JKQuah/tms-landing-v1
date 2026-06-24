export const runtime = 'edge';

import { ContactHeroSection } from "@/sections/contact/hero";
import { ContactMainSection } from "@/sections/contact/main";
import { ContactBottomStrip } from "@/sections/contact/bottom-strip";

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactHeroSection />
      <ContactMainSection />
      <ContactBottomStrip />
    </div>
  );
}
