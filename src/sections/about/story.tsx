"use client";

import { useEffect } from "react";
import { animate, inView, stagger } from "motion";

const milestones = [
  { year: "2022", title: "The problem", description: "Amir's tuition centre hit 200 students. Excel files broke, WhatsApp groups became unmanageable. No existing tool understood Malaysian education workflows." },
  { year: "2023", title: "First version", description: "Liyana joined and together they built the first internal version. Within six months, five centres across Selangor were beta-testing it." },
  { year: "2024", title: "Public launch", description: "Zonnetix opened to the public. The Free plan removed every barrier to entry. Within the year, over 120 centres signed up across Malaysia." },
  { year: "2025", title: "Expanding the platform", description: "WhatsApp alerts, multi-branch support, advanced analytics and AI features landed. Darren joined to accelerate the product roadmap." },
];

export function StorySection() {
  useEffect(() => {
    return inView(
      ".gsap-timeline",
      () => {
        animate(
          document.querySelectorAll(".gsap-milestone"),
          { x: [-32, 0], opacity: [0, 1] },
          { duration: 0.6, delay: stagger(0.14), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80 section-padding">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Our Story</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            From a broken spreadsheet to a platform
          </h2>
        </div>

        <div className="gsap-timeline relative border-l-2 border-slate-200 dark:border-slate-700 pl-8 space-y-10 ml-4">
          {milestones.map((m) => (
            <div key={m.year} className="gsap-milestone relative">
              <div className="absolute -left-[2.85rem] flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-900 border-2 border-primary shadow-sm">
                <span className="text-[10px] font-bold text-primary">{m.year.slice(2)}</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">{m.year}</p>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">{m.title}</h3>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
