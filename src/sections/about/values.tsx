"use client";

import { useEffect } from "react";
import { Heart, Shield, Lightbulb, TrendingUp } from "lucide-react";
import { animate, inView, stagger } from "motion";

const values = [
  { icon: Heart, title: "Centre-first", description: "Every decision starts with one question: does this make life easier for tuition and training centres? We build what operators actually need, not what looks good on a roadmap." },
  { icon: Shield, title: "Trust & transparency", description: "Clear pricing, no lock-in, open audit trails and honest communication. We believe software should be as transparent as the businesses that rely on it." },
  { icon: Lightbulb, title: "Simplicity first", description: "Complex problems deserve simple solutions. We strip away every unnecessary click so centre owners can focus on teaching, not troubleshooting." },
  { icon: TrendingUp, title: "Grow with our users", description: "From a 15-student class to a 2,000-member chain — Zonnetix scales with you. Our roadmap is driven directly by what our customers tell us they need next." },
];

export function ValuesSection() {
  useEffect(() => {
    return inView(
      ".gsap-values-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-value-card"),
          { y: [48, 0], opacity: [0, 1] },
          { duration: 0.65, delay: stagger(0.1), ease: [0.34, 1.44, 0.64, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">What we believe</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Values that shape every decision
          </h2>
        </div>

        <div className="gsap-values-grid grid gap-5 sm:grid-cols-2">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="gsap-value-card rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-900 p-7 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{v.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
