"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Zap } from "lucide-react";
import { animate, inView, stagger } from "motion";

import { Button } from "@/components/ui/button";

// Kept in step with the plans inside the app (Settings → Package).
const plans = [
  {
    key: "free",
    name: "Free",
    tagline: "Get started at no cost. Perfect for small tuition centres.",
    monthlyAmount: 0,
    yearlyMonthlyAmount: 0,
    yearlyTotal: 0,
    yearlyNote: null as string | null,
    highlight: false,
    comingSoon: false,
    cta: "Start Free",
    perks: [
      "Up to 15 students",
      "Up to 2 teacher accounts",
      "Up to 2 classes",
      "1 branch",
      "Parental portal",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    tagline:
      "Everything a growing tuition centre needs: up to 300 students, automatic billing, online payments and a parent portal.",
    monthlyAmount: 298,
    yearlyMonthlyAmount: 249,
    yearlyTotal: 2988,
    yearlyNote: "Save RM 588" as string | null,
    highlight: true,
    comingSoon: false,
    cta: "Start Pro",
    perks: [
      "Up to 300 students",
      "Unlimited teachers, classes and branches",
      "Automatic monthly billing",
      "Online payments (FPX via Billplz) and bank transfer with receipt upload",
      "PDF invoices and emailed receipts",
      "Overdue tracking and refunds",
      "Parent portal with payment and attendance",
      "Attendance tracking, reports and analytics",
      "Two-way feedback and in-app notifications",
    ],
  },
  {
    key: "max",
    name: "Max",
    tagline:
      "The full Zonnetix experience: advanced analytics, custom branding, and dedicated support for established centres.",
    monthlyAmount: 428,
    yearlyMonthlyAmount: 358,
    yearlyTotal: 4288,
    yearlyNote: "Save RM 848" as string | null,
    highlight: false,
    comingSoon: true,
    cta: "Coming Soon",
    perks: [
      "Everything in Pro",
      "Unlimited students",
      "Priority support",
      "Customisable branding",
      "Leave management",
      "Data export",
      "Calendar view",
      "Advanced analytics and reports email",
      "Early access to beta features",
      "AI-powered chatbot (coming soon)",
    ],
  },
];

// Must match the line-height of text-4xl (2.5rem = 40px at 16px base)
const CELL_H = 40;
// Extra full 0–9 cycles before landing, for slot-machine energy
const EXTRA_LAPS = 3;

/**
 * Builds a reel that always spins forward (0→9→0→…), completes EXTRA_LAPS
 * full cycles, then lands on `to`. This way the drum always turns in one
 * direction regardless of whether the value goes up or down.
 */
function buildReel(from: number, to: number): number[] {
  const minSteps = (to - from + 10) % 10 || 10; // at least one full turn
  const totalSteps = minSteps + EXTRA_LAPS * 10;
  const reel: number[] = [from];
  let cur = from;
  for (let i = 0; i < totalSteps; i++) {
    cur = (cur + 1) % 10;
    reel.push(cur);
  }
  return reel;
}

/** A single spinning digit column */
function DigitSlot({
  from,
  to,
  duration,
  highlight,
}: {
  from: number;
  to: number;
  duration: number;
  highlight: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reel = buildReel(from, to);

  useEffect(() => {
    if (!trackRef.current) return;
    animate(
      trackRef.current,
      { y: [0, -(reel.length - 1) * CELL_H] },
      { duration, ease: [0, 0, 0.06, 1] },
    );
  }, []);

  const cls = `font-display text-4xl font-bold tabular-nums leading-none select-none ${
    highlight ? "text-white" : "text-slate-950 dark:text-white"
  }`;

  return (
    <div
      style={{ height: CELL_H, overflow: "hidden", display: "inline-block" }}
    >
      <div ref={trackRef}>
        {reel.map((d, i) => (
          <div
            key={i}
            style={{ height: CELL_H }}
            className={`flex items-center ${cls}`}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Renders "RM 2,988 /yr" or "RM 299 /mo" where only tens and ones digits spin */
function AnimatedPrice({
  fromAmount,
  toAmount,
  slotKey,
  highlight,
  suffix,
}: {
  fromAmount: number;
  toAmount: number;
  slotKey: number;
  highlight: boolean;
  suffix: "/mo" | "/yr";
}) {
  const fromT = Math.floor((fromAmount % 100) / 10);
  const fromO = fromAmount % 10;

  // Everything above the last two digits, thousands separator included
  const toLead = toAmount.toLocaleString("en-US").slice(0, -2);
  const toT = Math.floor((toAmount % 100) / 10);
  const toO = toAmount % 10;

  const staticCls = `font-display text-4xl font-bold leading-none ${
    highlight ? "text-white" : "text-slate-950 dark:text-white"
  }`;
  const suffixCls = `text-sm self-end mb-px ${
    highlight ? "text-primary-foreground/60" : "text-slate-400"
  }`;

  return (
    <div className="flex items-center">
      {/* RM prefix + leading digits — no slot animation */}
      <span className={staticCls}>RM&thinsp;{toLead}</span>

      {/* Tens digit — settles last */}
      <DigitSlot
        key={`t-${slotKey}`}
        from={fromT}
        to={toT}
        duration={1.4}
        highlight={highlight}
      />

      {/* Ones digit — settles first */}
      <DigitSlot
        key={`o-${slotKey}`}
        from={fromO}
        to={toO}
        duration={1.8}
        highlight={highlight}
      />

      <span className={suffixCls}>&thinsp;{suffix}</span>
    </div>
  );
}

interface Props {
  period: "monthly" | "yearly";
}

export function PlansSection({ period }: Props) {
  const [slotKey, setSlotKey] = useState(0);
  const [fromPeriod, setFromPeriod] = useState<"monthly" | "yearly">(period);
  const prevPeriod = useRef(period);

  useEffect(() => {
    return inView(
      ".gsap-plans-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-plan-card"),
          { y: [60, 0], opacity: [0, 1], scale: [0.95, 1] },
          { duration: 0.7, delay: stagger(0.15), ease: [0.34, 1.44, 0.64, 1] },
        );
      },
      { margin: "0px 0px -20% 0px" },
    );
  }, []);

  useEffect(() => {
    if (prevPeriod.current === period) return;
    setFromPeriod(prevPeriod.current);
    prevPeriod.current = period;
    setSlotKey((k) => k + 1);
  }, [period]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
      <div className="gsap-plans-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => {
          const fromAmount =
            fromPeriod === "monthly" ? plan.monthlyAmount : plan.yearlyTotal;
          const toAmount =
            period === "monthly" ? plan.monthlyAmount : plan.yearlyTotal;

          return (
            <div
              key={plan.key}
              className={`gsap-plan-card relative flex flex-col rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                plan.highlight
                  ? "bg-primary text-primary-foreground shadow-lg ring-2 ring-primary/40"
                  : "border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-card"
              }`}
            >
              {plan.comingSoon && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    Coming Soon
                  </div>
                </div>
              )}

              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-secondary-foreground shadow-sm">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <p
                  className={`text-xs font-bold uppercase tracking-widest mb-2 ${plan.highlight ? "text-primary-foreground/70" : "text-slate-400 dark:text-slate-500"}`}
                >
                  {plan.name}
                </p>

                {plan.key === "free" ? (
                  <div className="flex items-center">
                    <span
                      className={`font-display text-4xl font-bold leading-none ${plan.highlight ? "text-white" : "text-slate-950 dark:text-white"}`}
                    >
                      RM 0
                    </span>
                  </div>
                ) : (
                  <AnimatedPrice
                    fromAmount={fromAmount}
                    toAmount={toAmount}
                    slotKey={slotKey}
                    highlight={plan.highlight}
                    suffix={period === "monthly" ? "/mo" : "/yr"}
                  />
                )}

                {plan.key !== "free" && period === "yearly" && (
                  <p
                    className={`text-xs mt-1 font-semibold ${plan.highlight ? "text-primary-foreground/70" : "text-green-600 dark:text-green-400"}`}
                  >
                    RM {plan.yearlyMonthlyAmount}/mo · {plan.yearlyNote}
                  </p>
                )}

                <p
                  className={`mt-2 text-sm ${plan.highlight ? "text-primary-foreground/70" : "text-slate-500 dark:text-slate-400"}`}
                >
                  {plan.tagline}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.perks.map((perk) => (
                  <li
                    key={perk}
                    className={`flex items-center gap-2.5 text-sm ${plan.highlight ? "text-primary-foreground/90" : "text-slate-600 dark:text-slate-300"}`}
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 ${plan.highlight ? "text-primary-foreground/70" : "text-primary"}`}
                    />
                    {perk}
                  </li>
                ))}
              </ul>

              {/* Pushed to the bottom so every plan's button lines up */}
              <div className="mt-auto">
                {plan.highlight ? (
                  <button className="inline-flex w-full items-center justify-center h-11 rounded-full bg-white text-primary text-sm font-semibold transition-all duration-200 hover:bg-white/90">
                    {plan.cta}
                  </button>
                ) : (
                  <Button
                    variant={plan.key === "free" ? "primary" : "secondary"}
                    className="w-full h-11 font-semibold"
                    disabled={plan.comingSoon}
                  >
                    {plan.cta}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
