"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";
import { animate, stagger } from "motion";

import { Button } from "@/components/ui/button";

export function AboutHeroSection() {
  useEffect(() => {
    animate([
      [".gsap-about-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-about-heading", { y: [48, 0], opacity: [0, 1] }, { duration: 0.9, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-about-desc", { y: [28, 0], opacity: [0, 1] }, { duration: 0.7, at: ">-0.55", ease: [0.33, 1, 0.68, 1] }],
      [".gsap-about-cta", { y: [20, 0], opacity: [0, 1] }, { duration: 0.5, at: ">-0.45", delay: stagger(0.12), ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative overflow-hidden section-padding pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="gsap-about-label inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent mb-6">
          <GraduationCap className="h-3.5 w-3.5" />
          About Zonnetix
        </p>
        <h1 className="gsap-about-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-slate-950 dark:text-white">
          Built by people who ran
          <br className="hidden sm:block" />
          <span className="text-primary"> training centres</span>
        </h1>
        <p className="gsap-about-desc mt-6 text-lg sm:text-xl leading-8 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Zonnetix was born from frustration. We were the tutors, coaches and operators drowning in spreadsheets — so we built the platform we always needed.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="gsap-about-cta">
            <Button className="h-12 px-7">Get in Touch</Button>
          </Link>
          <Link href="/features" className="gsap-about-cta">
            <Button variant="secondary" className="h-12 px-7">
              Explore Platform <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
