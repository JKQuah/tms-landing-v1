"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type FaqEntry = { question: string; answer: string };

/**
 * One ruled panel of questions. An open question gets a gold margin bar (like a
 * highlighter in an exercise book), a tinted row and a plus that turns into a close mark.
 * Height animates with grid rows, so it runs in CSS and needs no measuring.
 */
export function FaqAccordion({ items, className = "" }: { items: FaqEntry[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul
      className={`overflow-hidden rounded-3xl border border-slate-200 bg-white divide-y divide-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:divide-slate-800 ${className}`}
    >
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;

        return (
          <li
            key={item.question}
            className={`relative transition-colors duration-300 ${isOpen ? "bg-slate-50 dark:bg-slate-800/40" : ""}`}
          >
            <span
              aria-hidden
              className={`absolute inset-y-0 left-0 w-1 origin-top bg-secondary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "scale-y-100" : "scale-y-0"}`}
            />

            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-8 sm:py-6"
              >
                <span className="font-display text-base font-medium leading-snug text-slate-900 dark:text-white sm:text-[17px]">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen
                      ? "rotate-45 border-primary bg-primary text-primary-foreground"
                      : "border-slate-300 text-slate-500 group-hover:border-slate-500 group-hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:group-hover:border-slate-500 dark:group-hover:text-white"
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-[62ch] px-6 pb-6 pr-16 text-[15px] leading-7 text-slate-600 transition-opacity duration-300 motion-reduce:transition-none dark:text-slate-300 sm:px-8 sm:pr-20 ${isOpen ? "opacity-100" : "opacity-0"}`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
