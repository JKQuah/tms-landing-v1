"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Users, GraduationCap, LayoutGrid, DollarSign, CalendarDays, TrendingUp, ArrowRight } from "lucide-react";
import { animate, inView, stagger } from "motion";

import { Button } from "@/components/ui/button";

const features = [
  { icon: Users, title: "Students & Members", description: "Fast enrolment, complete session history, active/inactive status and self-registration links for any learner type." },
  { icon: GraduationCap, title: "Instructors & Coaches", description: "Profile management, payroll tracking, leave balances and schedule visibility for every teacher on your team." },
  { icon: LayoutGrid, title: "Sessions & Classes", description: "Flexible scheduling with capacity limits, instructor assignment and grade or level grouping built in." },
  { icon: DollarSign, title: "Finance & Billing", description: "Invoice generation, payment collection, salary disbursements and full financial records in one secure place." },
  { icon: CalendarDays, title: "Calendar & Schedule", description: "Weekly and monthly views for sessions, instructor schedules, public holidays and venue bookings." },
  { icon: TrendingUp, title: "Reports & Analytics", description: "Revenue trends, attendance rates and enrolment insights that help you grow with confidence." },
];

export function FeaturesSection() {
  useEffect(() => {
    return inView(
      ".gsap-features-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-feature-card"),
          { y: [48, 0], opacity: [0, 1] },
          { duration: 0.65, delay: stagger(0.08), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="section-padding bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Core Capabilities</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Every tool your training business needs, unified.
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400">
            Purpose-built features that work for any business model — from solo instructors to multi-branch academies.
          </p>
        </div>

        <div className="gsap-features-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="gsap-feature-card feature-card-shine group rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-6 shadow-card hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-100 mb-2">{feature.title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/features">
            <Button variant="secondary" className="h-11 px-6">
              See all features <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
