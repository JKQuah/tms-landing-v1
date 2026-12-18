"use client";

import { useEffect, useRef } from "react";
import { FileText, Layers, TrendingUp } from "lucide-react";
import { scroll } from "motion";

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

// Maps a global progress (0–1) to a local 0–1 within [start, end]
function rangeProgress(progress: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const step0 = container.querySelector<HTMLElement>(".gsap-step-0");
    const conn0 = container.querySelector<HTMLElement>(".gsap-conn-0");
    const step1 = container.querySelector<HTMLElement>(".gsap-step-1");
    const conn1 = container.querySelector<HTMLElement>(".gsap-conn-1");
    const step2 = container.querySelector<HTMLElement>(".gsap-step-2");

    // Initial hidden state
    [step0, step1, step2].forEach((el) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
    });
    [conn0, conn1].forEach((el) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "scaleX(0)";
      el.style.transformOrigin = "left";
    });

    const applyStep = (el: HTMLElement | null, p: number) => {
      if (!el) return;
      el.style.opacity = String(p);
      el.style.transform = `translateY(${(1 - p) * 28}px)`;
    };

    const applyConn = (el: HTMLElement | null, p: number) => {
      if (!el) return;
      el.style.opacity = String(p);
      el.style.transform = `scaleX(${p})`;
    };

    // 5 stages evenly split across scroll progress 0–1
    // step0: 0–0.2, conn0: 0.2–0.4, step1: 0.4–0.6, conn1: 0.6–0.8, step2: 0.8–1.0
    const cleanup = scroll(
      (progress: number) => {
        applyStep(step0, rangeProgress(progress, 0, 0.2));
        applyConn(conn0, rangeProgress(progress, 0.2, 0.4));
        applyStep(step1, rangeProgress(progress, 0.4, 0.6));
        applyConn(conn1, rangeProgress(progress, 0.6, 0.8));
        applyStep(step2, rangeProgress(progress, 0.8, 1.0));
      },
      { target: container, offset: ["start start", "end end"] },
    );

    return cleanup;
  }, []);

  return (
    // Tall container gives extra scroll room while the section stays sticky
    <div ref={containerRef} style={{ height: "200vh" }}>
      <section className="sticky top-0 h-screen flex items-center overflow-hidden bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-200/80 dark:border-slate-800/80">
        <div aria-hidden className="dots-partial pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8 sm:mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">How it works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
              From sign-up to fully operational in three steps
            </h2>
            <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              No long onboarding. No IT team. No surprises.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 relative">
            {/* Connectors run from one icon (3.5rem wide) to the next; icons are one column plus gap apart: (100% + 2rem) / 3 */}
            {/* Connector: step 1 → step 2 */}
            <div
              className="gsap-conn-0 hidden sm:block absolute top-7 h-px bg-gradient-to-r from-accent/60 to-secondary pointer-events-none"
              style={{ left: "3.5rem", width: "calc((100% + 2rem) / 3 - 3.5rem)" }}
            />
            {/* Connector: step 2 → step 3 */}
            <div
              className="gsap-conn-1 hidden sm:block absolute top-7 h-px bg-gradient-to-r from-secondary to-accent/60 pointer-events-none"
              style={{ left: "calc((100% + 2rem) / 3 + 3.5rem)", width: "calc((100% + 2rem) / 3 - 3.5rem)" }}
            />

            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className={`gsap-step-${i} relative text-center sm:text-left`}>
                  <div className="flex items-center justify-center sm:justify-start mb-5">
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
    </div>
  );
}
