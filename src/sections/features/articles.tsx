"use client";

import { useEffect } from "react";
import { Users, GraduationCap, DollarSign, CalendarDays, TrendingUp, CheckCircle2 } from "lucide-react";
import { animate, inView, stagger } from "motion";

const featureArticles = [
  {
    id: "students", label: "Students & Members", icon: Users, reverse: false,
    heading: "Manage every learner from first contact to long-term retention",
    description: "Fast enrolment flows, complete session history, active/inactive status and self-registration links make learner administration effortless — whether you manage 20 students or 2,000 members.",
    points: ["One-click enrolment with contact and guardian info", "Full session history and payment records per learner", "Active/inactive toggle with full audit trail", "Self-registration link for new enquiries"],
    visual: { metric1: { label: "Active learners", value: "482" }, metric2: { label: "New this month", value: "+24" }, detail: "Enrolment growth: +12% vs last term" },
  },
  {
    id: "instructors", label: "Instructors & Coaches", icon: GraduationCap, reverse: true,
    heading: "Track your team's performance, pay and schedule in one place",
    description: "Comprehensive profiles for every instructor or coach — salary structures, leave balances, session assignments and payroll history. Keep your team aligned and motivated regardless of how you pay them.",
    points: ["Salary structures: fixed, hourly or per-session", "Leave management with approval workflows", "Session assignments and availability views", "Payroll disbursement with exportable payslips"],
    visual: { metric1: { label: "Total instructors", value: "18" }, metric2: { label: "On leave today", value: "2" }, detail: "Payroll processed: RM 42,000 this month" },
  },
  {
    id: "finance", label: "Finance & Billing", icon: DollarSign, reverse: false,
    heading: "Invoices, payments and payroll under one secure roof",
    description: "Generate invoices automatically, record payments, track outstanding balances and disburse instructor pay — all with a complete audit trail. Full financial visibility whether you charge per session, monthly or by membership tier.",
    points: ["Automated invoice generation per learner or membership", "Payment recording with exportable receipts", "Outstanding balance alerts and follow-up tracking", "Instructor payroll with full disbursement history"],
    visual: { metric1: { label: "Monthly revenue", value: "RM 38.4K" }, metric2: { label: "Outstanding", value: "RM 8.4K" }, detail: "Collection rate: 78% within 7 days" },
  },
  {
    id: "calendar", label: "Calendar & Scheduling", icon: CalendarDays, reverse: true,
    heading: "Plan sessions and instructor schedules with complete visibility",
    description: "Weekly and monthly calendar views for sessions, coach availability and public holidays. Detect conflicts before they happen, manage venue bookings and keep every staff member aligned — no more spreadsheets.",
    points: ["Weekly and monthly session schedule views", "Instructor conflict detection in real time", "Public holiday overlays for Malaysia", "Venue and room capacity management"],
    visual: { metric1: { label: "Sessions this week", value: "34" }, metric2: { label: "Holiday days", value: "3" }, detail: "No scheduling conflicts detected" },
  },
  {
    id: "reports", label: "Reports & Analytics", icon: TrendingUp, reverse: false,
    heading: "Data-driven insights to grow your training business",
    description: "Revenue reports, attendance analytics, enrolment trends and instructor performance summaries. Export to PDF or Excel for management reviews, investor presentations or year-end summaries.",
    points: ["Revenue reports by month, session type or instructor", "Attendance trends with absence breakdowns", "Enrolment growth and churn analysis", "Export to PDF and Excel formats"],
    visual: { metric1: { label: "YoY growth", value: "+32%" }, metric2: { label: "Reports generated", value: "128" }, detail: "Avg enrolment up 18% vs last year" },
  },
];

export function FeatureArticlesSection() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>(".gsap-article").forEach((article, i) => {
      const isReverse = i % 2 !== 0;
      cleanups.push(
        inView(article, () => {
          const content = article.querySelector(".gsap-article-content");
          const visual = article.querySelector(".gsap-article-visual");
          const points = article.querySelectorAll(".gsap-article-point");
          if (content) animate(content, { x: [isReverse ? 50 : -50, 0], opacity: [0, 1] }, { duration: 0.85, ease: [0.25, 1, 0.5, 1] });
          if (visual) animate(visual, { x: [isReverse ? -50 : 50, 0], opacity: [0, 1] }, { duration: 0.85, delay: 0.15, ease: [0.25, 1, 0.5, 1] });
          if (points.length) animate(points, { x: [-16, 0], opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.08, { startDelay: 0.3 }), ease: [0.33, 1, 0.68, 1] });
        }, { margin: "0px 0px -22% 0px" })
      );
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 space-y-28 pb-28">
      {featureArticles.map((article) => {
        const Icon = article.icon;
        return (
          <article key={article.id} id={article.id} className={`gsap-article grid gap-12 lg:grid-cols-2 lg:items-center ${article.reverse ? "lg:[direction:rtl]" : ""}`}>
            <div className="gsap-article-content lg:[direction:ltr]">
              <div className="flex items-center gap-2 mb-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/8 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{article.label}</p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white leading-snug">{article.heading}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{article.description}</p>
              <ul className="mt-7 space-y-3">
                {article.points.map((point) => (
                  <li key={point} className="gsap-article-point flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="gsap-article-visual lg:[direction:ltr]">
              <div className="feature-visual-bg p-8">
                <div className="dashboard-card rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{article.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                      <div className="live-dot" />
                      <span className="text-xs font-semibold text-green-700 dark:text-green-400">Live</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="stat-card-accent rounded-xl p-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{article.visual.metric1.label}</p>
                      <p className="text-2xl font-bold font-display text-primary">{article.visual.metric1.value}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 p-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{article.visual.metric2.label}</p>
                      <p className="text-2xl font-bold font-display text-slate-900 dark:text-slate-100">{article.visual.metric2.value}</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50 p-4">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{article.visual.detail}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
