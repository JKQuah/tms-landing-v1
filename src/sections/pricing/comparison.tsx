"use client";

import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { animate, inView, stagger } from "motion";

// Kept in step with the plans inside the app (Settings → Package).
const pricingFeatures = [
  { name: "Students", free: "Up to 15", pro: "Up to 300", max: "Unlimited" },
  { name: "Teacher accounts", free: "Up to 2", pro: "Unlimited", max: "Unlimited" },
  { name: "Classes", free: "Up to 2", pro: "Unlimited", max: "Unlimited" },
  { name: "Branches", free: "1", pro: "Unlimited", max: "Unlimited" },
  { name: "Parental Portal", free: true, pro: true, max: true },
  { name: "Course Creation", free: false, pro: "Unlimited", max: "Unlimited" },
  { name: "Class Scheduling", free: false, pro: true, max: true },
  { name: "Attendance Tracking", free: false, pro: true, max: true },
  { name: "Reports & Analytics", free: false, pro: true, max: true },
  { name: "Finance & Billing", free: false, pro: true, max: true },
  { name: "Email Notifications", free: false, pro: true, max: true },
  { name: "Priority Support", free: false, pro: false, max: true },
  { name: "Early Access to Beta Features", free: false, pro: false, max: true },
  { name: "Customisable Branding", free: false, pro: false, max: true },
  { name: "Theme Editor", free: false, pro: false, max: true },
  { name: "Leave Management", free: false, pro: false, max: true },
  { name: "Data Export (PDF/Excel)", free: false, pro: false, max: true },
  { name: "Calendar View", free: false, pro: false, max: true },
  { name: "AI-powered Chatbot (coming soon)", free: false, pro: false, max: true },
];

export function ComparisonSection() {
  useEffect(() => {
    return inView(
      ".gsap-comparison-table",
      () => {
        animate(
          document.querySelectorAll(".gsap-table-row"),
          { x: [-20, 0], opacity: [0, 1] },
          { duration: 0.45, delay: stagger(0.04), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="gsap-comparison-table border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40 section-padding">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white text-center mb-10">Full feature comparison</h2>

        <div className="overflow-x-auto">
        <div className="min-w-[480px] overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-card">
          <div className="grid grid-cols-4 border-b border-slate-200/80 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-950 px-3 sm:px-6 py-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">Feature</div>
            {["Free", "Pro", "Max"].map((name) => (
              <div key={name} className={`text-center text-xs font-bold uppercase tracking-widest ${name === "Pro" ? "text-primary" : "text-slate-400 dark:text-slate-500"}`}>{name}</div>
            ))}
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {pricingFeatures.map((feature) => (
              <div key={feature.name} className="gsap-table-row grid grid-cols-4 px-3 sm:px-6 py-3.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
                <div className="font-medium text-slate-700 dark:text-slate-200">{feature.name}</div>
                {(["free", "pro", "max"] as const).map((key) => (
                  <div key={key} className="flex items-center justify-center">
                    {typeof feature[key] === "boolean" ? (
                      feature[key] ? <Check className="h-4 w-4 text-primary" /> : <X className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                    ) : (
                      <span className={`text-xs font-medium ${key === "pro" ? "text-primary font-semibold" : ""}`}>{feature[key] as string}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
