"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { animate, inView } from "motion";

import { Button } from "@/components/ui/button";

export function FeaturesCTASection() {
  useEffect(() => {
    return inView(
      ".gsap-bottom-cta",
      () => {
        animate(document.querySelectorAll(".gsap-bottom-cta"), { y: [36, 0], opacity: [0, 1] }, { duration: 0.75, ease: [0.25, 1, 0.5, 1] });
      },
      { margin: "0px 0px -15% 0px" },
    );
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="gsap-bottom-cta">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Ready to simplify your operations?
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Start free and upgrade as your business grows. No credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing"><Button className="h-12 px-8">Get Started Free</Button></Link>
            <Link href="/pricing">
              <Button variant="secondary" className="h-12 px-8">View Pricing <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
