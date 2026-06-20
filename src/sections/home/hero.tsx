"use client";

import { useEffect } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react";
import { animate, stagger } from "motion";

import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { GridBackground } from "@/components/ui/grid-background";

const pillars = [
  { icon: Zap, text: "Live in under 10 minutes" },
  { icon: Shield, text: "Enterprise-grade security" },
  { icon: BarChart3, text: "Real-time analytics" },
];

export function HeroSection() {
  useEffect(() => {
    animate([
      [".gsap-hero-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-hero-heading", { y: [56, 0], opacity: [0, 1] }, { duration: 0.9, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-hero-desc", { y: [28, 0], opacity: [0, 1] }, { duration: 0.7, at: ">-0.55", ease: [0.33, 1, 0.68, 1] }],
      [".gsap-hero-btn", { y: [20, 0], opacity: [0, 1] }, { duration: 0.55, at: ">-0.5", delay: stagger(0.12), ease: [0.33, 1, 0.68, 1] }],
      [".gsap-hero-pillars", { y: [14, 0], opacity: [0, 1] }, { duration: 0.45, at: ">-0.35", ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative min-h-dvh flex flex-col items-center justify-center text-center pt-24 pb-16 px-4 overflow-hidden">
      <Spotlight />
      <GridBackground>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="gsap-hero-label inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-secondary-foreground mb-8">
            <BookOpen className="h-3 w-3 text-accent" />
            Trusted by 500+ coaching &amp; education businesses in Malaysia
          </div>

          <h1 className="gsap-hero-heading font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold leading-[1.04] tracking-tight text-slate-950 dark:text-white">
            Manage every learner,{" "}
            <span className="gradient-text">session &amp; payment</span> — from
            one platform.
          </h1>

          <p className="gsap-hero-desc mt-7 text-lg sm:text-xl leading-8 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Whether you run a tuition centre, music school, sports academy or
            personal coaching practice — Zonnetix handles everything from
            enrolments to payroll in one unified system.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing" className="gsap-hero-btn">
              <Button className="h-12 px-8 text-[15px] font-semibold rounded-full">
                Start for Free
              </Button>
            </Link>
            <Link href="/features" className="gsap-hero-btn">
              <Button variant="secondary" className="h-12 px-8 text-[15px] rounded-full">
                Explore Features <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="gsap-hero-pillars mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-400 dark:text-slate-500">
            {pillars.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </GridBackground>
    </section>
  );
}
