"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { animate, inView } from "motion";

import { Button } from "@/components/ui/button";

export function FAQCTASection() {
  useEffect(() => {
    return inView(
      ".gsap-cta-block",
      () => {
        animate(
          document.querySelectorAll(".gsap-cta-block"),
          { y: [36, 0], opacity: [0, 1] },
          { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
        );
      },
      { margin: "0px 0px -14% 0px" },
    );
  }, []);

  return (
    <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40 section-padding">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="gsap-cta-block">
          <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white">
            Still have questions?
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Our team is happy to help. Reach out and we&apos;ll get back to you
            within 1 - 3 business day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing">
              <Button className="h-12 px-8">Get Started Free</Button>
            </Link>
            <Button variant="secondary" className="h-12 px-8">
              Contact Support <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
