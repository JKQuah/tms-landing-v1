"use client";

import { useEffect } from "react";
import { animate } from "motion";

export function FAQHeroSection() {
  useEffect(() => {
    animate([
      [".gsap-faq-label", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }],
      [".gsap-faq-heading", { y: [40, 0], opacity: [0, 1] }, { duration: 0.8, at: ">-0.3", ease: [0.25, 1, 0.5, 1] }],
      [".gsap-faq-desc", { y: [28, 0], opacity: [0, 1] }, { duration: 0.7, at: ">-0.5", ease: [0.33, 1, 0.68, 1] }],
    ]);
  }, []);

  return (
    <section className="relative overflow-hidden section-padding pb-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="gsap-faq-label text-xs font-semibold uppercase tracking-widest text-accent mb-4">FAQ</p>
        <h1 className="gsap-faq-heading font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
          Answers to common questions
        </h1>
        <p className="gsap-faq-desc mt-5 text-lg leading-7 text-slate-600 dark:text-slate-300">
          Everything you need to know about Zonnetix, from getting started to managing your billing and data.
        </p>
      </div>
    </section>
  );
}
