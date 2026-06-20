"use client";

import { useState } from "react";

import { PricingHeroSection } from "@/sections/pricing/hero";
import { PlansSection } from "@/sections/pricing/plans";
import { ComparisonSection } from "@/sections/pricing/comparison";
import { PricingFAQSection } from "@/sections/pricing/faq";

export default function PricingPage() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="pt-20">
      <PricingHeroSection period={period} setPeriod={setPeriod} />
      <PlansSection period={period} />
      {/* <ComparisonSection /> */}
      <PricingFAQSection />
    </div>
  );
}
