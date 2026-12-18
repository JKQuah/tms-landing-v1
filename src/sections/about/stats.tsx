"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "motion";

// Matches the Our Story timeline. Years are shown as they are, not counted up from 0.
const stats = [
  { end: 2023, suffix: "", label: "First version built", count: false },
  { end: 2, suffix: " years", label: "Used daily at Singapore Math Wizard", count: true },
  { end: 500, suffix: "+", label: "Students managed", count: true },
  { end: 2027, suffix: "", label: "Public launch", count: false },
];

function StatCounter({
  end,
  suffix,
  label,
  delay,
  count,
}: {
  end: number;
  suffix: string;
  label: string;
  delay: number;
  count: boolean;
}) {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el || !count) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = 0 + suffix;

    return inView(
      el,
      () => {
        animate(0, end, {
          duration: 1.8,
          delay,
          ease: [0.16, 1, 0.3, 1],
          onUpdate(v) {
            el.textContent = Math.round(v) + suffix;
          },
        });
      },
      { margin: "0px 0px -10% 0px" },
    );
  }, [end, suffix, delay, count]);

  return (
    <div className="text-center">
      <p className="font-display text-4xl sm:text-5xl font-bold text-primary tabular-nums">
        <span ref={numRef}>{end}{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

export function AboutStatsSection() {
  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-y-10 gap-x-6 sm:grid-cols-4">
          {stats.map((s, i) => (
            <StatCounter key={s.label} {...s} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
