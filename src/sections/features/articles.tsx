"use client";

import { useEffect } from "react";
import {
  Users,
  GraduationCap,
  DollarSign,
  CalendarDays,
  TrendingUp,
  Check,
} from "lucide-react";
import Image from "next/image";
import { animate, inView } from "motion";

const featureArticles = [
  {
    id: "students",
    photo: {
      src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: "Teacher at a blackboard with students raising their hands",
    },
    icon: Users,
    reverse: false,
    heading: "Manage every learner from first contact to long-term retention",
    description:
      "Fast enrolment flows, complete session history, active/inactive status and self-registration links make learner administration effortless — whether you manage 20 students or 2,000 members.",
    points: [
      "One-click enrolment with contact and guardian info",
      "Full session history and payment records per learner",
      "Active/inactive toggle with full audit trail",
      "Self-registration link for new enquiries",
    ],
    visual: {
      metric1: { label: "Active learners", value: "482" },
      metric2: { label: "New this month", value: "+24" },
      detail: "Enrolment growth: +12% vs last term",
    },
  },
  {
    id: "instructors",
    photo: {
      src: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: "Finance manager reviewing spreadsheets with an ipad",
    },
    icon: GraduationCap,
    reverse: true,
    heading: "Track your team's performance, pay and schedule in one place",
    description:
      "Comprehensive profiles for every instructor or coach — salary structures, leave balances, session assignments and payroll history. Keep your team aligned and motivated regardless of how you pay them.",
    points: [
      "Salary structures: fixed, hourly or per-session",
      "Leave management with approval workflows",
      "Session assignments and availability views",
      "Payroll disbursement with exportable payslips",
    ],
    visual: {
      metric1: { label: "Total instructors", value: "18" },
      metric2: { label: "On leave today", value: "2" },
      detail: "Payroll processed: RM 42,000 this month",
    },
  },
  {
    id: "finance",
    photo: {
      src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&h=900&fit=crop&q=80&auto=format",
      alt: "Invoices and tax forms beside a calculator",
    },
    icon: DollarSign,
    reverse: false,
    heading: "Bills go out on their own. Parents pay online.",
    description:
      "Set your billing day once and Zonnetix issues every student's monthly bill, with fees that follow the courses they take. Parents pay online through FPX or by bank transfer from their portal, and each payment is recorded automatically with a full audit trail.",
    points: [
      "Automatic monthly bills on the day you choose, due 1 to 4 weeks later",
      "Online payments (FPX via Billplz) and bank transfer with receipt upload for you to approve",
      "Every payment emails a receipt with a PDF attached",
      "Bills marked overdue automatically, with refunds that keep the record",
      "Instructor payroll with full disbursement history",
    ],
    visual: {
      metric1: { label: "Monthly revenue", value: "RM 38.4K" },
      metric2: { label: "Outstanding", value: "RM 8.4K" },
      detail: "Collection rate: 78% within 7 days",
    },
  },
  {
    id: "calendar",
    photo: {
      src: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&h=900&fit=crop&q=80&auto=format",
      alt: "Monthly planner open beside a cup of coffee",
    },
    icon: CalendarDays,
    reverse: true,
    heading: "Plan sessions and instructor schedules with complete visibility",
    description:
      "Weekly and monthly calendar views for sessions, coach availability and public holidays. Detect conflicts before they happen, manage venue bookings and keep every staff member aligned — no more spreadsheets.",
    points: [
      "Weekly and monthly session schedule views",
      "Instructor conflict detection in real time",
      "Public holiday overlays for Malaysia",
      "Venue and room capacity management",
    ],
    visual: {
      metric1: { label: "Sessions this week", value: "34" },
      metric2: { label: "Holiday days", value: "3" },
      detail: "No scheduling conflicts detected",
    },
  },
  {
    id: "reports",
    photo: {
      src: "https://images.unsplash.com/photo-1794990285796-0ad5509d59db?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: "Analytics charts on a screen",
    },
    icon: TrendingUp,
    reverse: false,
    heading: "Data-driven insights to grow your training business",
    description:
      "Revenue reports, attendance analytics, enrolment trends and instructor performance summaries. Export to PDF or Excel for management reviews, investor presentations or year-end summaries.",
    points: [
      "Revenue reports by month, session type or instructor",
      "Attendance trends with absence breakdowns",
      "Enrolment growth and churn analysis",
      "Export to PDF and Excel formats",
    ],
    visual: {
      metric1: { label: "YoY growth", value: "+32%" },
      metric2: { label: "Reports generated", value: "128" },
      detail: "Avg enrolment up 18% vs last year",
    },
  },
];

export function FeatureArticlesSection() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];
    const ease = [0.25, 1, 0.5, 1] as const;

    document
      .querySelectorAll<HTMLElement>(".gsap-article")
      .forEach((article, i) => {
        const isReverse = i % 2 !== 0;
        const content = article.querySelector<HTMLElement>(
          ".gsap-article-content",
        );
        const visual = article.querySelector<HTMLElement>(
          ".gsap-article-visual",
        );
        if (!content || !visual) return;

        // Slide only, no fade. Offset up front so nothing jumps when the slide starts.
        const contentFrom = `translateX(${isReverse ? 50 : -50}px)`;
        const visualFrom = `translateX(${isReverse ? -50 : 50}px)`;
        content.style.transform = contentFrom;
        visual.style.transform = visualFrom;

        cleanups.push(
          inView(
            article,
            () => {
              animate(
                content,
                { transform: [contentFrom, "translateX(0px)"] },
                { duration: 0.85, ease },
              );
              animate(
                visual,
                { transform: [visualFrom, "translateX(0px)"] },
                { duration: 0.85, delay: 0.15, ease },
              );
            },
            { margin: "0px 0px -22% 0px" },
          ),
          () => {
            content.style.transform = "";
            visual.style.transform = "";
          },
        );
      });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    // Clipped at full width, so the offset slides never add sideways scroll or get cut at the content edge
    <div className="overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 space-y-28 pb-28">
        {featureArticles.map((article) => {
          const Icon = article.icon;
          return (
            <article
              key={article.id}
              id={article.id}
              className={`gsap-article grid gap-12 lg:grid-cols-2 lg:items-center ${article.reverse ? "lg:[direction:rtl]" : ""}`}
            >
              <div className="gsap-article-content lg:[direction:ltr]">
                {/* <Icon className="mb-5 h-8 w-8 text-primary" strokeWidth={2.5} /> */}
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white leading-snug">
                  {article.heading}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                  {article.description}
                </p>
                <ul className="mt-7 space-y-3">
                  {article.points.map((point) => (
                    <li
                      key={point}
                      className="gsap-article-point flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="gsap-article-visual lg:[direction:ltr]">
                {/* Square photo, with the feature's key figure on top */}
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={article.photo.src}
                    alt={article.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover"
                  />
                  {/* <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:min-w-72 dark:bg-slate-900/95">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{article.visual.metric1.label}</p>
                    <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{article.visual.metric1.value}</p>
                  </div>
                </div> */}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
