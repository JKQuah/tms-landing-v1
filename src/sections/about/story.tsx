"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, scroll, stagger } from "motion";

const milestones: { year: string; short?: string; title: string; description: ReactNode }[] = [
  {
    year: "2022",
    title: "The problem",
    description: (
      <>
        <a
          href="https://www.sgmathwizard.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-900 underline decoration-secondary decoration-2 underline-offset-4 hover:decoration-primary dark:text-white"
        >
          Singapore Math Wizard
        </a>{" "}
        was growing, and the admin couldn&apos;t keep up. Fees lived in one spreadsheet,
        attendance in another, and every parent question meant scrolling back through a
        WhatsApp group. The tools on the market were built for schools or gyms, not for a
        tuition centre running weekly classes and collecting fees every month.
      </>
    ),
  },
  {
    year: "2023",
    title: "First version",
    description:
      "Olzzonne joined Admellis to build the first version, shaped around how a centre actually runs its week: classes, attendance, then fees at the end of the month.",
  },
  {
    year: "2024–2025",
    short: "24–25",
    title: "Built inside one centre",
    description:
      "For two years, Zonnetix ran only at Singapore Math Wizard. No outside customers, just one centre's real days: staff ran their classes, attendance and fees on it, and every rough edge they hit at the front desk became the next thing to fix.",
  },
  {
    year: "2026",
    title: "Opening it up",
    description:
      "Admellis decided other centres should have the same tool. The year went into fine-tuning: making it work for centres of any size, adding multi-branch support and the parent app, and smoothing setup so a new centre can start in minutes.",
  },
  {
    year: "2027",
    title: "Public launch",
    description:
      "Zonnetix opens to every centre, with a Free plan to try it on real classes before paying anything. From there it keeps expanding, with LHDN e-Invoice first on the list and the rest shaped by what centre owners ask for.",
  },
];

// ── Folding box geometry ──────────────────────────────────────────────
// A cardboard box in isometric view. Box corners are (x, y, z) with z up;
// x runs to the right-front, y to the left-front.
type P3 = [number, number, number];
type FlapName = "left" | "right" | "back" | "front";

const W = 160; // box width and depth
const H = 128; // box height
const L = 80; // flap length (half the width, so closed flaps meet in the middle)
const MAX_ANGLE = (125 * Math.PI) / 180; // fully open: past upright, leaning outward
const ORIGIN = { x: 208, y: 250 };

const project = ([x, y, z]: P3) =>
  `${(ORIGIN.x + (x - y) * Math.cos(Math.PI / 6)).toFixed(1)},${(ORIGIN.y + (x + y) * 0.5 - z).toFixed(1)}`;
const poly = (pts: P3[]) => pts.map(project).join(" ");

// Each flap is hinged on one top edge; closed it lies flat pointing inward
const FLAPS: Record<FlapName, { a: P3; b: P3; inward: P3; pair: "top" | "under" }> = {
  left: { a: [0, 0, H], b: [0, W, H], inward: [1, 0, 0], pair: "under" },
  right: { a: [W, 0, H], b: [W, W, H], inward: [-1, 0, 0], pair: "under" },
  back: { a: [0, 0, H], b: [W, 0, H], inward: [0, 1, 0], pair: "top" },
  front: { a: [0, W, H], b: [W, W, H], inward: [0, -1, 0], pair: "top" },
};

function flapPoints(flap: (typeof FLAPS)[FlapName], angle: number) {
  // Rotate the flap about its hinge: inward when closed, up, then outward
  const c = Math.cos(angle);
  const sz = Math.sin(angle);
  const tip = (p: P3): P3 => [p[0] + L * flap.inward[0] * c, p[1] + L * flap.inward[1] * c, p[2] + L * sz];
  return poly([flap.a, flap.b, tip(flap.b), tip(flap.a)]);
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const dotted = {
  strokeWidth: 2.5,
  strokeDasharray: "0 7",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/** Dotted line drawing of the box. Fills use the section colour so nearer parts hide farther lines. */
function FoldingBox({ ref }: { ref: React.Ref<SVGSVGElement> }) {
  // Painted back to front. The left/right pair sits under the front/back pair when closed.
  const order: FlapName[] = ["left", "right", "back", "front"];
  return (
    <svg
      ref={ref}
      viewBox="0 0 416 416"
      className="h-full w-full fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
    >
      {/* Front-left and front-right sides */}
      <polygon {...dotted} points={poly([[0, W, 0], [W, W, 0], [W, W, H], [0, W, H]])} />
      <polygon {...dotted} points={poly([[W, 0, 0], [W, W, 0], [W, W, H], [W, 0, H]])} />
      {/* The opening, a shade darker to read as the inside */}
      <polygon
        {...dotted}
        className="fill-slate-100 dark:fill-slate-800"
        points={poly([[0, 0, H], [W, 0, H], [W, W, H], [0, W, H]])}
      />
      {order.map((name) => (
        <polygon key={name} {...dotted} data-flap={name} points={flapPoints(FLAPS[name], 0)} />
      ))}
    </svg>
  );
}

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<SVGSVGElement>(null);

  // Folding box in the background: its flaps open as the story scrolls by
  useEffect(() => {
    const section = sectionRef.current;
    const svg = boxRef.current;
    if (!section || !svg) return;

    const flaps = Array.from(svg.querySelectorAll<SVGPolygonElement>("[data-flap]"));
    const draw = (p: number) => {
      // Top pair (front/back) opens first, the pair underneath (left/right) follows
      const top = easeInOut(clamp01(p / 0.5));
      const under = easeInOut(clamp01((p - 0.4) / 0.55));
      for (const el of flaps) {
        const flap = FLAPS[el.dataset.flap as FlapName];
        el.setAttribute("points", flapPoints(flap, (flap.pair === "top" ? top : under) * MAX_ANGLE));
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(1);
      return;
    }
    draw(0);
    return scroll(draw, {
      target: section,
      // Closed as the story enters the screen, fully open as it scrolls away
      offset: ["start 0.6", "end 0.3"],
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = document.querySelector<HTMLElement>(".gsap-timeline");
    if (!timeline) return;

    const wide = window.matchMedia("(min-width: 768px)").matches;
    const items = Array.from(timeline.querySelectorAll<HTMLElement>(".gsap-milestone"));
    // Each entry slides out from the centre line towards its own side
    const offset = (el: HTMLElement) => (wide && el.dataset.side === "left" ? 24 : -24);
    for (const el of items) {
      el.style.opacity = "0";
      el.style.transform = `translateX(${offset(el)}px)`;
    }

    const stop = inView(
      timeline,
      () => {
        animate(
          items,
          { opacity: 1, transform: "translateX(0px)" },
          { duration: 0.6, delay: stagger(0.14), ease: [0.22, 1, 0.36, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );

    return () => {
      stop();
      for (const el of items) {
        el.style.opacity = "";
        el.style.transform = "";
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-x-clip bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80 section-padding"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Our Story</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            From a broken spreadsheet to a platform
          </h2>
        </div>

        <div className="relative">
          {/* Sits off to the right, staying in view while the timeline scrolls past (tablet up) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
            <div className="sticky top-[calc(50vh-13rem)] ml-auto -mr-24 h-[26rem] w-[26rem] lg:-mr-56">
              <FoldingBox ref={boxRef} />
            </div>
          </div>

        <ol className="gsap-timeline relative space-y-12 md:space-y-0">
          {milestones.map((m, i) => {
            const left = i % 2 === 1;
            return (
              <li
                key={m.year}
                // From tablet up, each entry tucks in beside the end of the one before, on the opposite side
                className={`relative grid grid-cols-[2.5rem_1fr] gap-x-6 md:grid-cols-[1fr_2.5rem_1fr] md:gap-x-10 ${i > 0 ? "md:-mt-12" : ""}`}
              >
                {/* Line from this circle to the next one, so it stops at the last circle.
                    Next circle centre = this item's bottom + its top margin (3rem on phones,
                    -3rem from tablet up) + 1.25rem */}
                {i < milestones.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-5 top-5 bottom-[-4.25rem] w-0.5 -translate-x-1/2 bg-slate-200 dark:bg-slate-700 md:left-1/2 md:bottom-7"
                  />
                )}

                <div className="relative col-start-1 row-start-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-white shadow-sm dark:bg-slate-900 md:col-start-2">
                  <span className={`whitespace-nowrap font-bold tracking-tight text-primary ${m.short ? "text-[10px]" : "text-xs"}`}>{m.short ?? m.year.slice(2)}</span>
                </div>

                <div
                  data-side={left ? "left" : "right"}
                  className={`gsap-milestone col-start-2 row-start-1 pt-1 ${left ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}
                >
                  <p className="font-display text-2xl font-bold tabular-nums text-primary">{m.year}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{m.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}
