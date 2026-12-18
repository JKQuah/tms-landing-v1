import Link from "next/link";
import { Users, GraduationCap, LayoutGrid, DollarSign, CalendarDays, TrendingUp, ArrowRight } from "lucide-react";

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
  return (
    <section className="section-padding bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-slate-950 dark:text-white">
            And the everyday work, in the same place
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400">
            From solo instructors to multi-branch academies.
          </p>
          <Link href="/features" className="mt-7 inline-block">
            <Button variant="secondary" className="h-11 px-6">
              See all features <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title} className="flex gap-4 border-t border-slate-200 py-6 dark:border-slate-800">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{feature.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
