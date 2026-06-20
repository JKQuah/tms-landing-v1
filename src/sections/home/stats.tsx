"use client";

import { useEffect } from "react";
import { animate, inView, stagger } from "motion";

const stats = [
  { to: 10, suffix: "+", label: "Active businesses", sub: "Across Malaysia", cls: "gsap-count-0" },
  { to: 500, suffix: "+", label: "Learners managed", sub: "Monthly active", cls: "gsap-count-1" },
  { to: 99.9, suffix: "%", label: "Platform uptime", sub: "SLA guaranteed", cls: "gsap-count-2", decimals: 1 },
  { to: 4.9, suffix: "/5", label: "Customer rating", sub: "Avg satisfaction", cls: "gsap-count-3", decimals: 1 },
];

export function StatsSection() {
  useEffect(() => {
    return inView(
      ".gsap-stats-section",
      () => {
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const to = parseFloat(el.dataset.count!);
          const suffix = el.dataset.suffix || "";
          const decimals = parseInt(el.dataset.decimals || "0");
          const counter = { n: 0 };
          animate(counter, { n: to }, {
            duration: 2.5,
            ease: [0.33, 1, 0.68, 1],
            onUpdate: () => { el.textContent = counter.n.toFixed(decimals) + suffix; },
            onComplete: () => { el.textContent = to.toFixed(decimals) + suffix; },
          });
        });
        animate(
          document.querySelectorAll(".gsap-stat-item"),
          { y: [36, 0], opacity: [0, 1], scale: [0.94, 1] },
          { duration: 0.65, delay: stagger(0.12), ease: [0.34, 1.52, 0.64, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="gsap-stats-section border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-slate-200/80 dark:divide-slate-800/80">
          {stats.map((stat) => (
            <div key={stat.label} className="gsap-stat-item text-center lg:px-8 first:pl-0 last:pr-0">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                <span
                  data-count={stat.to}
                  data-suffix={stat.suffix}
                  data-decimals={stat.decimals ?? 0}
                  className={stat.cls}
                >
                  {stat.to}{stat.suffix}
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">{stat.label}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
