"use client";

import { useEffect } from "react";
import {
  GraduationCap,
  Wallet,
  TriangleAlert,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { animate, scroll } from "motion";

const STAT_CARDS = [
  {
    label: "TOTAL STUDENTS",
    value: "347",
    growth: "+12.4%",
    icon: GraduationCap,
  },
  { label: "TOTAL REVENUE", value: "RM 42.8K", growth: "+8.7%", icon: Wallet },
  {
    label: "OUTSTANDING",
    value: "RM 6,350",
    growth: "+3.1%",
    icon: TriangleAlert,
  },
  {
    label: "TOTAL INQUIRIES",
    value: "24",
    growth: "+33.3%",
    icon: MessageSquare,
  },
] as const;

const REVENUE_MONTHS = [
  { month: "Jan", collected: 42, outstanding: 31 },
  { month: "Feb", collected: 58, outstanding: 44 },
  { month: "Mar", collected: 51, outstanding: 20 },
  { month: "Apr", collected: 79, outstanding: 52 },
  { month: "May", collected: 68, outstanding: 18 },
  { month: "Jun", collected: 100, outstanding: 38 },
  { month: "Jul", collected: 87, outstanding: 29 },
  { month: "Aug", collected: 74, outstanding: 47 },
  { month: "Sep", collected: 92, outstanding: 22 },
  { month: "Oct", collected: 83, outstanding: 55 },
  { month: "Nov", collected: 96, outstanding: 34 },
  { month: "Dec", collected: 110, outstanding: 41 },
];

const STUDENT_STATUS = [
  { label: "Active", count: 312, pct: "89.9%", color: "#1e3a5f" },
  { label: "Inactive", count: 35, pct: "10.1%", color: "#c9a84c" },
];

// SVG line chart helpers — viewBox 0 0 300 72, 6 points, step=60
const CHART_W = 300;
const CHART_H = 72;
const CHART_PAD = 8; // vertical padding inside chart
const CHART_STEP = CHART_W / (REVENUE_MONTHS.length - 1);

function toY(value: number, max: number) {
  return CHART_H - CHART_PAD - (value / max) * (CHART_H - CHART_PAD * 2);
}

const MAX_COLLECTED = Math.max(...REVENUE_MONTHS.map((d) => d.collected));
const MAX_OUTSTANDING = Math.max(...REVENUE_MONTHS.map((d) => d.outstanding));

const collectedPoints = REVENUE_MONTHS.map(
  (d, i) => `${i * CHART_STEP},${toY(d.collected, MAX_COLLECTED)}`,
).join(" ");

const outstandingPoints = REVENUE_MONTHS.map(
  (d, i) => `${i * CHART_STEP},${toY(d.outstanding, MAX_OUTSTANDING)}`,
).join(" ");

// Close the polyline path to the bottom edge for the filled area
const collectedFill = `${collectedPoints} ${CHART_W},${CHART_H} 0,${CHART_H}`;
const outstandingFill = `${outstandingPoints} ${CHART_W},${CHART_H} 0,${CHART_H}`;

export function ShowcaseSection() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(min-width: 768px)").matches
    )
      return;

    const showcaseSection = document.querySelector<HTMLElement>(
      ".gsap-showcase-section",
    );
    const showcase = document.querySelector<HTMLElement>(".gsap-showcase");
    const showcaseHeading = document.querySelector<HTMLElement>(
      ".gsap-showcase-heading",
    );

    if (!showcaseSection || !showcase || !showcaseHeading) return;

    showcaseSection.style.minHeight = "calc(100vh + 640px)";
    showcase.style.transform = "perspective(1200px) rotateX(20deg) scale(1.05)";

    const stopShowcase = scroll(
      animate(
        showcase,
        {
          transform: [
            "perspective(1200px) rotateX(20deg) scale(1.05)",
            "perspective(1200px) rotateX(0deg) scale(1)",
          ],
        },
        { ease: "linear" },
      ),
      { target: showcaseSection },
    );
    const stopHeading = scroll(
      animate(showcaseHeading, { y: [0, -64] }, { ease: "linear" }),
      { target: showcaseSection },
    );

    return () => {
      stopShowcase();
      stopHeading();
      showcaseSection.style.minHeight = "";
      showcase.style.transform = "";
      showcaseHeading.style.transform = "";
    };
  }, []);

  return (
    <section className="gsap-showcase-section relative my-20 bg-white dark:bg-slate-950">
      <div
        className="md:sticky md:top-0 md:h-[120vh] flex flex-col items-center justify-center py-20 md:py-0 overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        <div className="gsap-showcase-heading text-center mb-8 px-4 max-w-4xl w-full mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            The Platform
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Everything in one intelligent dashboard
          </h2>
          <p className="mt-3 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            A live view of your entire business — attendance, revenue, sessions
            and activity — updated in real time.
          </p>
        </div>

        <div
          className="gsap-showcase dashboard-card p-6 sm:p-8 w-full max-w-5xl mx-auto px-4 sm:px-6"
          style={{ willChange: "transform" }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-1 text-xs text-slate-400 dark:text-slate-500">
            <span>Academic Year 2025/2026</span>
            <span className="w-px h-3 bg-slate-200 dark:bg-slate-700" />
            <span>Saturday, June 20, 2026</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-0.5">
            Dashboard
          </h3>
          <p className="text-sm text-slate-400 dark:text-slate-500 mb-5">
            Overview of your centre&apos;s performance and analytics.
          </p>

          {/* Stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {STAT_CARDS.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 leading-tight">
                    {m.label}
                  </p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 shrink-0">
                    <m.icon
                      className="h-4 w-4 text-slate-400 dark:text-slate-500"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {m.value}
                </p>
                <p className="text-[11px] text-green-600 dark:text-green-400 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  <span className="font-semibold">{m.growth}</span>
                  <span className="text-slate-400 dark:text-slate-500 font-normal">
                    from last month
                  </span>
                </p>
              </div>
            ))}
          </div>

          {/* Bottom panels */}
          <div className="grid sm:grid-cols-[1fr_260px] gap-3">
            {/* Revenue Overview */}
            <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Revenue Overview
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Monthly collected revenue vs outstanding
                  </p>
                </div>
                <div className="flex items-center gap-1 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300">
                  12m <span className="ml-0.5 text-slate-400">▾</span>
                </div>
              </div>
              <div className="flex items-center gap-6 mb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">
                    Period Total
                  </p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    RM 218,500
                  </p>
                </div>
                <div className="w-px h-8 bg-slate-100 dark:bg-slate-800" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">
                    MOM Growth
                  </p>
                  <p className="text-lg font-bold text-amber-500 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" /> +8.7%
                  </p>
                </div>
              </div>

              {/* Line chart */}
              <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="w-full">
                <defs>
                  <linearGradient
                    id="fillCollected"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="fillOutstanding"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Filled areas */}
                <polygon
                  points={outstandingFill}
                  fill="url(#fillOutstanding)"
                />
                <polygon points={collectedFill} fill="url(#fillCollected)" />
                {/* Lines */}
                <polyline
                  points={outstandingPoints}
                  fill="none"
                  stroke="#c9a84c"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polyline
                  points={collectedPoints}
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {/* Dots */}
                {REVENUE_MONTHS.map((d, i) => (
                  <g key={d.month}>
                    <circle
                      cx={i * CHART_STEP}
                      cy={toY(d.collected, MAX_COLLECTED)}
                      r="2.5"
                      fill="#1e3a5f"
                    />
                    <circle
                      cx={i * CHART_STEP}
                      cy={toY(d.outstanding, MAX_OUTSTANDING)}
                      r="2.5"
                      fill="#c9a84c"
                    />
                  </g>
                ))}
              </svg>

              {/* Month labels */}
              <div className="flex justify-between mt-1 px-0.5">
                {REVENUE_MONTHS.map((d) => (
                  <span
                    key={d.month}
                    className="text-[9px] text-slate-400 dark:text-slate-500"
                  >
                    {d.month}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <div className="w-3 h-0.5 rounded-full bg-[#1e3a5f]" />{" "}
                  Collected
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <div className="w-3 h-0.5 rounded-full bg-[#c9a84c]" />{" "}
                  Outstanding
                </div>
              </div>
            </div>

            {/* Student Status */}
            <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                Student Status
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
                Current enrollment breakdown
              </p>
              {/* Donut chart */}
              <div className="flex justify-center mb-4">
                <div className="relative w-28 h-28">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full -rotate-90"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="10"
                      className="dark:stroke-slate-800"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="#1e3a5f"
                      strokeWidth="10"
                      strokeDasharray="214.9 23.9"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="#c9a84c"
                      strokeWidth="10"
                      strokeDasharray="23.9 214.9"
                      strokeDashoffset="-214.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      347
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight text-center">
                      Total
                      <br />
                      Students
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {STUDENT_STATUS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: s.color }}
                      />
                      <span className="text-slate-600 dark:text-slate-400">
                        {s.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <span className="text-slate-400">{s.count}</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {s.pct}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
