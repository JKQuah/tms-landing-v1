"use client";

import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { animate } from "motion";

export function ContactHeroSection() {
  useEffect(() => {
    animate([
      [".gsap-hero-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-hero-heading", { y: [40, 0], opacity: [0, 1] }, { duration: 0.8, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-hero-desc", { y: [24, 0], opacity: [0, 1] }, { duration: 0.6, at: ">-0.5", ease: [0.33, 1, 0.68, 1] }],
      [".gsap-hero-benefits", { y: [20, 0], opacity: [0, 1] }, { duration: 0.5, at: ">-0.4", ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative section-padding pb-10 overflow-hidden bg-white dark:bg-slate-950">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.86 0.12 95 / 0.12) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="gsap-hero-label text-xs font-semibold uppercase tracking-widest text-accent mb-4">Talk to Sales</p>
        <h1 className="gsap-hero-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          Let&apos;s build something great together
        </h1>
        <p className="gsap-hero-desc mt-5 text-lg leading-7 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          Tell us about your business and we&apos;ll show you exactly how Zonnetix can help. No hard sells, just a genuine conversation.
        </p>

        <ul className="gsap-hero-benefits mt-8 flex flex-wrap items-center justify-center gap-3">
          {["Free 30-min demo", "No commitment", "Live in 10 minutes"].map((b) => (
            <li key={b} className="flex items-center gap-1.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
