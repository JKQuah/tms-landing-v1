"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Check,
  FileText,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { animate, inView } from "motion";

import { ParentPayDemo } from "./parent-pay-demo";

/** The owner's worry, in their own words, ahead of each answer */
function Worry({ children, className }: { children: string; className: string }) {
  return (
    <p
      className={`mb-5 inline-block rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm font-medium ${className}`}
    >
      “{children}”
    </p>
  );
}

function Points({ items, iconClass }: { items: string[]; iconClass: string }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-6">
          <Check className={`mt-1 h-4 w-4 shrink-0 ${iconClass}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

const heading = "font-display text-2xl sm:text-3xl font-bold leading-tight";
// scroll-mt keeps the fixed header off a block reached from a hero link
const tile = "gsap-pillar scroll-mt-32 rounded-3xl p-6 sm:p-9";

const branches = [
  { name: "Subang Jaya", students: 184, classes: 22 },
  { name: "Puchong", students: 96, classes: 12 },
  { name: "Kajang", students: 41, classes: 6 },
];

export function PillarsSection() {
  // Branch shown as selected in the switcher demo; follows hover, focus or tap
  const [activeBranch, setActiveBranch] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiles = Array.from(section.querySelectorAll<HTMLElement>(".gsap-pillar"));
    // Hide up front, so a tile never shows, vanishes, then fades back in
    for (const el of tiles) {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
    }

    // Tiles that enter in the same frame get a short stagger instead of popping as one block
    let queued = 0;
    let resetFrame = 0;

    const stop = inView(
      tiles,
      (el) => {
        const delay = queued++ * 0.08;
        cancelAnimationFrame(resetFrame);
        resetFrame = requestAnimationFrame(() => (queued = 0));
        // A full transform string (not the `y` shorthand) runs on the compositor via WAAPI,
        // so the parent-app demo's work on the main thread can't make it stutter
        animate(
          el,
          { opacity: 1, transform: "translateY(0px)" },
          { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        );
      },
      { margin: "0px 0px -8% 0px" },
    );

    return () => {
      stop();
      cancelAnimationFrame(resetFrame);
      for (const el of tiles) {
        el.style.opacity = "";
        el.style.transform = "";
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding border-y border-slate-200/80 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-slate-950 dark:text-white">
            The headaches of running a centre, handled
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
            Tax changes, anxious parents, a second branch, private student
            records. Here is how Zonnetix deals with each one.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* LHDN e-Invoice */}
          <article
            id="e-invoice"
            className={`${tile} border border-slate-200 bg-white text-slate-600 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 lg:col-span-7`}
          >
            <div className="grid items-center gap-8 sm:grid-cols-[1.2fr_1fr]">
              <div>
                <Worry className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  e-Invoicing is one more thing I have to figure out.
                </Worry>
                <h3 className={`${heading} text-slate-950 dark:text-white`}>LHDN e-Invoice</h3>
                <p className="mt-4 text-sm leading-6">
                  We are bringing LHDN e-Invoice into the same billing you use
                  for monthly fees, so it is not another system to learn. Ask us
                  about timing.
                </p>
              </div>

              <div
                aria-hidden
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-slate-900"
              >
                <div className="flex items-center justify-between">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-semibold text-slate-500">
                    INV-0142
                  </span>
                </div>
                <dl className="mt-4 space-y-2 text-xs">
                  {[
                    ["Mathematics, Form 4", "RM 180.00"],
                    ["Science, Form 4", "RM 160.00"],
                    ["Materials", "RM 20.00"],
                  ].map(([label, amount]) => (
                    <div key={label} className="flex justify-between gap-3">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="font-medium tabular-nums">{amount}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold">
                    <dt>Total</dt>
                    <dd className="tabular-nums">RM 360.00</dd>
                  </div>
                </dl>
                <p className="mt-4 rounded-lg border border-dashed border-slate-300 py-2 text-center text-xs font-semibold text-slate-500">
                  e-Invoice: coming soon
                </p>
              </div>
            </div>
          </article>

          {/* Parent app */}
          <article
            id="parent-app"
            className={`${tile} border border-slate-200 bg-white text-slate-600 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 flex flex-col lg:col-span-5 lg:row-span-2`}
          >
            <div>
              <Worry className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                Parents keep messaging me about fees and attendance.
              </Worry>
              <h3 className={`${heading} text-slate-950 dark:text-white`}>A parent app they can check themselves</h3>
              <p className="mt-3 text-sm leading-6">
                Opens in the phone&apos;s browser, with nothing to download.
              </p>
              <Points
                iconClass="text-primary"
                items={[
                  "See bills, pay online or by bank transfer, download receipts",
                  "Check attendance and achievements",
                  "Switch between children on one login",
                ]}
              />
            </div>

            <ParentPayDemo />
          </article>

          {/* Multi-branch */}
          <article
            id="multi-branch"
            className={`${tile} border border-slate-200 bg-white text-slate-600 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 lg:col-span-7`}
          >
            <div className="grid items-center gap-8 sm:grid-cols-[1.2fr_1fr]">
              <div>
                <Worry className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  A second branch means a second set of spreadsheets.
                </Worry>
                <h3 className={`${heading} text-slate-950 dark:text-white`}>
                  Multi-branch, one login
                </h3>
                <Points
                  iconClass="text-primary"
                  items={[
                    "Switch between branches in a tap",
                    "Keep each branch’s students and classes organised",
                    "Unlimited branches on Pro",
                  ]}
                />
              </div>

              <ul className="space-y-2.5" aria-label="Example branch switcher">
                {branches.map((branch, i) => (
                  <li key={branch.name}>
                  <button
                    type="button"
                    aria-pressed={i === activeBranch}
                    onMouseEnter={() => setActiveBranch(i)}
                    onFocus={() => setActiveBranch(i)}
                    onClick={() => setActiveBranch(i)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${i === activeBranch ? "border-primary bg-primary text-primary-foreground" : "border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"}`}
                  >
                    <Building2 className="h-5 w-5 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">
                        {branch.name}
                      </span>
                      <span className="block text-xs opacity-70">
                        {branch.students} students, {branch.classes} classes
                      </span>
                    </span>
                    {i === activeBranch && <Check className="ml-auto h-4 w-4" />}
                  </button>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Student data privacy */}
          <article
            id="privacy"
            className={`${tile} border border-slate-200 bg-white text-slate-600 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 lg:col-span-12`}
          >
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <Worry className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  Could another centre ever get hold of my student list?
                </Worry>
                <h3 className={`${heading} text-slate-950 dark:text-white`}>
                  Your students’ data is never shared between centres
                </h3>
                <Points
                  iconClass="text-primary"
                  items={[
                    "Every student record belongs to one centre only",
                    "Strictly no sharing of student data among centres",
                    "Teachers and parents see only what their role allows",
                  ]}
                />
              </div>

              <div
                role="img"
                aria-label="Your centre and another centre are walled off from each other"
                className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 sm:gap-5"
              >
                <div className="flex flex-col items-center justify-center rounded-2xl bg-primary p-4 text-center text-primary-foreground sm:p-6">
                  <ShieldCheck className="h-8 w-8" />
                  <p className="mt-3 text-sm font-bold">Your centre</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs opacity-75">
                    <Users className="hidden h-3.5 w-3.5 sm:block" /> Your students
                  </p>
                </div>
                <div className="relative flex w-8 items-center justify-center">
                  <span className="absolute inset-y-0 w-px bg-slate-300 dark:bg-slate-600" />
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <Lock className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 p-4 text-center text-slate-500 dark:border-slate-600 dark:text-slate-400 sm:p-6">
                  <Building2 className="h-8 w-8" />
                  <p className="mt-3 text-sm font-bold">Another centre</p>
                  <p className="mt-1 text-xs">No access to yours</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
