"use client";

import { useEffect } from "react";
import { animate } from "motion";

interface Props {
  period: "monthly" | "yearly";
  setPeriod: (p: "monthly" | "yearly") => void;
}

export function PricingHeroSection({ period, setPeriod }: Props) {
  useEffect(() => {
    animate([
      [".gsap-price-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-price-heading", { y: [40, 0], opacity: [0, 1] }, { duration: 0.8, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-price-desc", { y: [28, 0], opacity: [0, 1] }, { duration: 0.7, at: ">-0.5", ease: [0.33, 1, 0.68, 1] }],
      [".gsap-period-toggle", { y: [16, 0], opacity: [0, 1] }, { duration: 0.5, at: ">-0.4", ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative overflow-hidden section-padding pb-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="gsap-price-label text-xs font-semibold uppercase tracking-widest text-accent mb-4">Pricing</p>
        <h1 className="gsap-price-heading font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
          Simple, transparent pricing that scales with you
        </h1>
        <p className="gsap-price-desc mt-5 text-lg leading-7 text-slate-600 dark:text-slate-300">
          Free forever, then upgrade only when you need it. No hidden fees, no long-term contracts.
        </p>

        <div className="gsap-period-toggle mt-8 inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 p-1 text-sm">
          <button
            onClick={() => setPeriod("monthly")}
            className={`rounded-full px-5 py-2.5 font-medium transition-all duration-200 ${period === "monthly" ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setPeriod("yearly")}
            className={`rounded-full px-5 py-2.5 font-medium transition-all duration-200 flex items-center gap-2 ${period === "yearly" ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}
          >
            Yearly
            <span className="text-xs font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded-full">
              Save up to 16%
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
