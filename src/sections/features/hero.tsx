"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { animate, stagger } from "motion";

import { Button } from "@/components/ui/button";

export function FeaturesHeroSection() {
  useEffect(() => {
    animate([
      [".gsap-page-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-page-heading", { y: [40, 0], opacity: [0, 1] }, { duration: 0.8, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-page-desc", { y: [28, 0], opacity: [0, 1] }, { duration: 0.7, at: ">-0.5", ease: [0.33, 1, 0.68, 1] }],
      [".gsap-page-cta", { y: [20, 0], opacity: [0, 1] }, { duration: 0.5, at: ">-0.4", delay: stagger(0.12), ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative overflow-hidden section-padding pb-0">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="gsap-page-label text-xs font-semibold uppercase tracking-widest text-accent mb-4">Platform Features</p>
        <h1 className="gsap-page-heading font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white">
          Powerful tools for every part of your business
        </h1>
        <p className="gsap-page-desc mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          From first enrolment to monthly payroll, Zonnetix handles every operation — so you can focus on delivering great coaching and education.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/pricing" className="gsap-page-cta"><Button className="h-12 px-7">Start for Free</Button></Link>
          <Link href="/pricing" className="gsap-page-cta">
            <Button variant="secondary" className="h-12 px-7">View Pricing <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
