"use client";

import { useEffect } from "react";
import { FileText, Layers, TrendingUp } from "lucide-react";
import { animate, inView, stagger } from "motion";

const steps = [
  {
    num: "01",
    icon: FileText,
    title: "Import & set up in minutes",
    description:
      "Add your students, teachers and classes with our guided wizard or CSV import. Most centres are live in under 10 minutes — no IT team required.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Manage everything from one dashboard",
    description:
      "Attendance, invoices, payroll, scheduling, and reports — all in one clean, intuitive interface accessible from any device.",
  },
  {
    num: "03",
    icon: TrendingUp,
    title: "Grow with real-time insights",
    description:
      "Spot attendance trends, track revenue targets and expand to new branches with confidence, backed by data you can act on immediately.",
  },
];

export function HowItWorksSection() {
  useEffect(() => {
    return inView(
      ".gsap-steps-section",
      () => {
        animate(
          document.querySelectorAll(".gsap-step"),
          { y: [50, 0], opacity: [0, 1] },
          { duration: 0.7, delay: stagger(0.18), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -20% 0px" },
    );
  }, []);

  return (
    <section className="gsap-steps-section section-padding bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">How it works</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            From sign-up to fully operational in three steps
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            No long onboarding. No IT team. No surprises.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 relative">
          <div className="hidden sm:block absolute top-11 left-1/3 right-1/3 h-px bg-gradient-to-r from-accent/60 via-secondary/40 to-accent/60" />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="gsap-step relative text-center sm:text-left">
                <div className="inline-flex items-center justify-center sm:justify-start mb-5">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                      {i + 1}
                    </span>
                  </div>
                </div>
                <p className="font-display text-xs font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600 mb-2">
                  Step {step.num}
                </p>
                <h3 className="font-display text-[17px] font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
