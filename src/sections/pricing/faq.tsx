"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { animate, inView, stagger } from "motion";

import { Button } from "@/components/ui/button";

const faqs = [
  { q: "Can I try Zonnetix for free?", a: "Yes. The Free plan is always available so your centre can start managing students, teachers, classes and billing without a commitment." },
  { q: "How does yearly billing work?", a: "Yearly plans offer roughly 17% savings compared to monthly billing. You're charged once annually and retain access for the full year." },
  { q: "Can I upgrade or downgrade anytime?", a: "Absolutely. You can change your plan at any time and the difference is prorated to your current billing cycle." },
  { q: "Is there a setup fee?", a: "No setup fees. You can import your existing student and teacher data in minutes using our guided onboarding." },
];

export function PricingFAQSection() {
  useEffect(() => {
    return inView(
      ".gsap-faq-section",
      () => {
        animate(
          document.querySelectorAll(".gsap-faq-item"),
          { y: [32, 0], opacity: [0, 1] },
          { duration: 0.55, delay: stagger(0.1), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="gsap-faq-section section-padding bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white text-center mb-10">Pricing questions answered</h2>

        <div className="space-y-4">
          {faqs.map((item) => (
            <details key={item.q} className="gsap-faq-item group rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-900 px-6 py-5 shadow-sm">
              <summary className="cursor-pointer text-sm font-semibold text-slate-900 dark:text-white flex items-center justify-between gap-4 list-none">
                {item.q}
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-open:rotate-90 transition-transform duration-200" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>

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
