"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";

const INTERVAL_MS = 2500;

const points = [
  {
    text: "Replaces spreadsheets, WhatsApp groups and manual invoicing",
    src: "https://images.unsplash.com/photo-1783115259399-3a5a3e0e4592?w=1000&h=1000&fit=crop&q=80&auto=format",
    alt: "Hands typing on a laptop showing a crowded spreadsheet",
  },
  {
    text: "Works for 10 students or 10,000, and scales with your business",
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1000&h=1000&fit=crop&q=80&auto=format",
    alt: "A full classroom of students listening to a teacher",
  },
  {
    text: "One subscription covers all staff, branches and business functions",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&h=1000&fit=crop&q=80&auto=format",
    alt: "A team working together at their laptops",
  },
  {
    text: "Local customer support that understands your industry",
    src: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&h=1000&fit=crop&q=80&auto=format",
    alt: "A support person helping someone at a laptop",
  },
];

export function PhotoTrustSection() {
  const [active, setActive] = useState(0);
  // Paused while the pointer or keyboard focus is in the list, or by the button
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);

  // People who ask for reduced motion start paused; they can still press play
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || hovered) return;
    const id = window.setTimeout(
      () => setActive((i) => (i + 1) % points.length),
      INTERVAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [active, paused, hovered]);

  const running = !paused && !hovered;

  return (
    <section className="border-t border-slate-200/80 bg-white py-16 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* One square photo, crossfading to match the active point */}
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100 shadow-card dark:bg-slate-800">
          {points.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={i === active ? p.alt : ""}
              aria-hidden={i !== active}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className={`object-cover transition-opacity duration-500 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold tabular-nums text-slate-900 shadow-sm dark:bg-slate-900/95 dark:text-white">
            {active + 1} / {points.length}
          </span>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl dark:text-white">
            Run every part of your centre with total clarity
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-500 dark:text-slate-400">
            Built for coaching and education businesses in Malaysia, not adapted
            from generic HR or CRM software.
          </p>

          <ul
            className="mt-8 border-t border-slate-200 dark:border-slate-800"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            {points.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p.text}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={isActive}
                    className={`relative w-full cursor-pointer border-b border-slate-200 py-4 text-left text-[15px] leading-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-800 ${
                      isActive
                        ? "font-semibold text-slate-950 dark:text-white"
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                    }`}
                  >
                    {p.text}
                    {/* Progress bar: fills over the 2.5 seconds before the next point */}
                    {isActive && (
                      <span
                        key={`${active}-${running}`}
                        aria-hidden
                        className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-primary"
                        style={{
                          animation: running
                            ? `point-progress ${INTERVAL_MS}ms linear forwards`
                            : "none",
                          transform: running ? undefined : "scaleX(0)",
                        }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <Link href="/pricing">
              <Button className="h-11 px-7">
                See pricing <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-300 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
