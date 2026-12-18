import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";

const faqs = [
  { question: "Can I try Zonnetix for free?", answer: "Yes. The Free plan is always available so your centre can start managing students, teachers, classes and billing without a commitment." },
  { question: "How does yearly billing work?", answer: "Paying yearly saves you up to 16%: RM 588 a year on Pro and RM 848 a year on Max. You're charged once a year and keep access for the full year." },
  { question: "Can I upgrade or downgrade anytime?", answer: "Absolutely. You can change your plan at any time and the difference is prorated to your current billing cycle." },
  { question: "Is there a setup fee?", answer: "Setup or data migration is a RM 199 fee. As a launch promo, it's free for our first 30 new customers." },
];

export function PricingFAQSection() {
  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white text-center mb-10">Pricing questions answered</h2>

        <FaqAccordion items={faqs} />

        <div className="mt-10 text-center">
          <Link href="/faq">
            <Button variant="secondary" className="h-11 px-6">
              See all FAQ <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
