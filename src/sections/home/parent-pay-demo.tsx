"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CircleCheck, Loader2, Mail } from "lucide-react";
import { inView } from "motion";

/**
 * Looping demo of a parent paying fees in the parent app. The cursor pays
 * Chloe's fees, then clicks Ethan's tab and pays his, then switches back.
 */
type Step =
  | "idle" // first view only: card shown, cursor resting
  | "move" // cursor glides to "Pay now"
  | "press"
  | "processing"
  | "success"
  | "toTab" // cursor glides to the other child's tab
  | "tabPress"
  | "switched"; // other child's unpaid card shown, cursor still on the tab

const STEPS: { step: Step; ms: number }[] = [
  { step: "idle", ms: 1200 },
  { step: "move", ms: 900 },
  { step: "press", ms: 300 },
  { step: "processing", ms: 1800 },
  { step: "success", ms: 2200 },
  { step: "toTab", ms: 900 },
  { step: "tabPress", ms: 300 },
  { step: "switched", ms: 800 },
];
const MOVE_INDEX = 1;

const CHILDREN = [
  { name: "Chloe", fees: 360, attendance: "Present today, Mathematics" },
  { name: "Ethan", fees: 280, attendance: "Present today, Science" },
];

type Point = { x: number; y: number };

export function ParentPayDemo() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [child, setChild] = useState(0);
  const [running, setRunning] = useState(false);
  // Cursor targets relative to the phone: the pay button and each child's tab
  const [button, setButton] = useState<Point>({ x: 0, y: 0 });
  const [tabs, setTabs] = useState<Point[]>([]);

  const step = STEPS[index].step;
  const current = CHILDREN[child];
  const nextChild = (child + 1) % CHILDREN.length;

  // Measure targets so the cursor lands on them at any width
  useLayoutEffect(() => {
    const measure = () => {
      const phone = phoneRef.current?.getBoundingClientRect();
      const btn = buttonRef.current?.getBoundingClientRect();
      if (!phone || !btn) return;
      const centre = (r: DOMRect): Point => ({
        x: r.left - phone.left + r.width * 0.55,
        y: r.top - phone.top + r.height * 0.5,
      });
      setButton(centre(btn));
      setTabs(
        tabRefs.current.map((t) => (t ? centre(t.getBoundingClientRect()) : { x: 0, y: 0 })),
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Play only while on screen, and never for people who ask for reduced motion
  useEffect(() => {
    const phone = phoneRef.current;
    if (!phone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return inView(
      phone,
      () => {
        setRunning(true);
        return () => setRunning(false);
      },
      { amount: 0.4 },
    );
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      if (step === "tabPress") setChild(nextChild);
      // After switching child, go straight to paying for them
      setIndex((i) => (i === STEPS.length - 1 ? MOVE_INDEX : i + 1));
    }, STEPS[index].ms);
    return () => window.clearTimeout(id);
  }, [index, running, step, nextChild]);

  const paid = step === "success" || step === "toTab" || step === "tabPress";
  const rest: Point = { x: button.x + 70, y: button.y + 150 };
  const cursor: Point =
    step === "move" || step === "press"
      ? button
      : step === "toTab" || step === "tabPress"
        ? (tabs[nextChild] ?? rest)
        : step === "switched"
          ? (tabs[child] ?? rest)
          : rest;
  const pressing = step === "press" || step === "tabPress";

  return (
    <div
      ref={phoneRef}
      aria-hidden
      className="relative mx-auto mt-8 w-full max-w-64 flex-1 overflow-hidden rounded-t-[2rem] border-8 border-b-0 border-slate-900 bg-slate-100 p-4 text-slate-900 lg:-mb-9"
    >
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-300" />
      <div className="flex gap-2 text-xs font-bold">
        {CHILDREN.map((c, i) => (
          <span
            key={c.name}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            className={`rounded-full px-3 py-1 transition-all duration-200 ${
              i === child ? "bg-primary text-primary-foreground" : "bg-slate-200"
            } ${step === "tabPress" && i === nextChild ? "scale-90" : "scale-100"}`}
          >
            {c.name}
          </span>
        ))}
      </div>

      {/* Fees card: fixed height so the steps never shift the layout */}
      <div className="relative mt-3 h-[124px] rounded-xl bg-white p-3 shadow-sm">
        {paid ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="pay-pop flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white">
              <CircleCheck className="h-6 w-6" />
            </span>
            <p className="mt-2 text-sm font-bold">Payment successful</p>
            <p className="text-xs text-slate-500">
              RM {current.fees} paid for {current.name}
            </p>
          </div>
        ) : (
          <>
            <p className="text-xs text-slate-500">December fees</p>
            <p className="font-display text-2xl font-bold tabular-nums">RM {current.fees}</p>
            <div
              ref={buttonRef}
              className={`relative mt-2 flex h-8 items-center justify-center gap-1.5 overflow-hidden rounded-full text-xs font-bold transition-all duration-150 ${
                step === "processing"
                  ? "bg-slate-200 text-slate-600"
                  : "bg-accent text-accent-foreground"
              } ${step === "press" ? "scale-95" : "scale-100"}`}
            >
              {step === "processing" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Processing payment
                </>
              ) : (
                "Pay now"
              )}
              {step === "press" && (
                <span className="tap-ripple absolute h-8 w-8 rounded-full bg-white/60" />
              )}
            </div>
          </>
        )}
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-xl bg-white p-3 text-xs shadow-sm">
        <CircleCheck className="h-4 w-4 shrink-0 text-green-600" />
        {current.attendance}
      </div>
      <div
        className={`mt-2 flex items-center gap-2 rounded-xl p-3 text-xs shadow-sm transition-colors duration-300 ${
          paid ? "bg-amber-50 ring-1 ring-amber-300" : "bg-white"
        }`}
      >
        <Mail className="h-4 w-4 shrink-0 text-amber-600" />
        <span className="flex-1 whitespace-nowrap">
          {paid ? "Receipt emailed" : "Receipt sent to your email"}
        </span>
        {paid && <span className="text-[10px] font-semibold text-amber-700">Just now</span>}
      </div>

      {/* Cursor: glides between the pay button and the children's tabs */}
      {running && (
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-0 top-0 z-10 h-6 w-6 drop-shadow-md"
          style={{
            transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${pressing ? 0.85 : 1})`,
            opacity: step === "success" ? 0 : 1,
            transition:
              "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out",
          }}
        >
          <path
            d="M4 2.5v17.2l4.6-4.4 3 6.9 3.1-1.3-3-6.8h6.4L4 2.5z"
            fill="white"
            stroke="#0f172a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
