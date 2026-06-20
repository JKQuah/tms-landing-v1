"use client";

import {
  AppleCardsCarousel,
  type CarouselCard,
} from "@/components/ui/apple-cards-carousel";

const carouselCards: CarouselCard[] = [
  {
    id: "students",
    tint: "#1e3a5f",
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=85&auto=format&fit=crop",
    alt: "Students studying together at a tuition centre",
    label: "Students & Enrolment",
    headline: "Complete learner profiles from first contact to final exam",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Every learner gets a rich profile the moment they enrol — contact
          details, emergency contacts, medical notes, fee history and attendance
          in one place. No more scattered spreadsheets.
        </p>
        <ul className="space-y-3">
          {[
            "Bulk import from CSV or your existing system in minutes",
            "Custom fields for any data your centre needs to track",
            "Automatic trial-to-enrolment conversion reminders",
            "Parent / guardian portal with real-time progress updates",
            "Waitlist management with auto-notify on vacancy",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "scheduling",
    tint: "#c9a84c",
    src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=85&auto=format&fit=crop",
    alt: "Piano lesson in a music school",
    label: "Scheduling",
    headline: "Smart timetables that detect conflicts before they happen",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Our scheduling engine understands your venues, teachers and learner
          groups. It warns you before you double-book a room or overload a
          coach, and lets students self-book from approved slots.
        </p>
        <ul className="space-y-3">
          {[
            "Drag-and-drop weekly planner with real-time conflict detection",
            "Recurring class templates — set once, run all term",
            "Teacher availability and leave management built in",
            "Automated reminders sent to students 24 hours before class",
            "Substitute teacher assignment with one click",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "branches",
    tint: "#1e3a5f",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=85&auto=format&fit=crop",
    alt: "Modern office buildings representing multiple locations",
    label: "Multi-branch",
    headline: "Manage unlimited locations from one unified account",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Growing to a second location shouldn&apos;t mean a second mess of
          spreadsheets. Zonnetix lets you run every branch under one login, with
          granular staff permissions and consolidated reporting.
        </p>
        <ul className="space-y-3">
          {[
            "Unlimited branches — no extra fee per location",
            "Role-based access: branch managers see only their data",
            "Transfer students between branches in two clicks",
            "Cross-branch consolidated revenue and attendance reports",
            "Single invoice for all branches or per-location billing",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "finance",
    tint: "#c9a84c",
    src: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=85&auto=format&fit=crop",
    alt: "Gold financial analytics and revenue charts",
    label: "Finance & Reports",
    headline: "Invoicing, payroll and analytics — fully automated",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Stop chasing payments manually. Zonnetix generates invoices on the
          first of every month, sends payment reminders automatically, and
          reconciles your bank feed so your accounts are always up to date.
        </p>
        <ul className="space-y-3">
          {[
            "Recurring invoices generated and sent automatically each cycle",
            "Online payment via FPX, credit card or e-wallet",
            "Teacher payroll calculated from attendance records",
            "Custom tax rates and GST-compliant invoice templates",
            "Revenue dashboards with month-on-month trend analysis",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "attendance",
    tint: "#1e3a5f",
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=85&auto=format&fit=crop",
    alt: "Teacher taking attendance in a classroom",
    label: "Attendance",
    headline: "One tap to mark, instant visibility for parents and staff",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Teachers mark attendance on any device in under a minute. Parents get
          an instant notification when their child is checked in. Owners see
          real-time occupancy across every class and branch.
        </p>
        <ul className="space-y-3">
          {[
            "QR-code or manual attendance — works offline too",
            "Instant push notification to parent on check-in",
            "Automatic flagging of students below 80% attendance",
            "Monthly attendance reports exportable to PDF or Excel",
            "Make-up class tracking linked to the original session",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "communication",
    tint: "#c9a84c",
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=85&auto=format&fit=crop",
    alt: "Professional team communicating and collaborating",
    label: "Communication",
    headline: "Reach every parent and student without leaving the platform",
    content: (
      <div className="space-y-5">
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Send targeted announcements, payment reminders or individual messages
          directly from Zonnetix. No more WhatsApp groups that only some parents
          see.
        </p>
        <ul className="space-y-3">
          {[
            "Broadcast messages filtered by class, branch or student tag",
            "Automated payment overdue reminders on a custom schedule",
            "Two-way messaging so parents can reply to staff directly",
            "WhatsApp, email and in-app notification in one send",
            "Message read-receipts and delivery tracking",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="mt-1 h-4 w-4 shrink-0 rounded-full bg-accent/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-accent block" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
];

export function PlatformInActionSection() {
  return (
    <section className="section-padding bg-slate-50/60 dark:bg-slate-900/30 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            Platform in action
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Built for the real work of running a training business
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            From classroom to courts, from invoices to payroll — every workflow
            in one place. Click any card to explore.
          </p>
        </div>
      </div>

      <div className="relative pl-4 lg:pl-60">
        <AppleCardsCarousel cards={carouselCards} />
      </div>
    </section>
  );
}
