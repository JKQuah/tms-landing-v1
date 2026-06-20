"use client";

import { useEffect } from "react";
import { Target, Eye } from "lucide-react";
import { animate, inView, stagger } from "motion";

export function MissionVisionSection() {
  useEffect(() => {
    return inView(
      ".gsap-mv-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-mv-card"),
          { y: [44, 0], opacity: [0, 1] },
          { duration: 0.7, delay: stagger(0.18), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -20% 0px" },
    );
  }, []);

  return (
    <section className="bg-slate-50/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80 section-padding">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-mv-grid grid gap-6 sm:grid-cols-2">
          <div className="gsap-mv-card rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-8 shadow-card">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary mb-5">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-3">Our Mission</h2>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              To eliminate operational chaos for every coaching and education business in Southeast Asia — giving owners back the time and clarity to focus on what they do best: developing talent and changing lives.
            </p>
          </div>

          <div className="gsap-mv-card rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-8 shadow-card">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary-foreground mb-5">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-3">Our Vision</h2>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              A future where any training centre — from a single tutor in Subang to a 20-branch music academy — has the same operational intelligence as a Fortune 500 company, at a price that makes sense for their scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
