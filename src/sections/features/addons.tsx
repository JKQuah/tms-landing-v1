"use client";

import { useEffect } from "react";
import { Building2, Mail, Cloud } from "lucide-react";
import { animate, inView, stagger } from "motion";

const addons = [
  { plan: "All plans", icon: Mail, title: "Emailed receipts", description: "Every payment sends the parent a receipt by email, with a matching PDF they can keep." },
  { plan: "Pro plan", icon: Building2, title: "Multi-branch", description: "Manage unlimited locations from one account, and switch between branches in a tap. Free covers one branch." },
  { plan: "All plans", icon: Cloud, title: "Cloud-native", description: "Access your business data from any device, anywhere. No installations, no server maintenance — just log in and go." },
];

export function AddonsSection() {
  useEffect(() => {
    return inView(
      ".gsap-addons-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-addon-card"),
          { y: [48, 0], opacity: [0, 1] },
          { duration: 0.65, delay: stagger(0.12), ease: [0.34, 1.44, 0.64, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80 section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Plan Extras</p>
          <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white">
            Built to grow with your business
          </h2>
        </div>
        <div className="gsap-addons-grid grid gap-6 sm:grid-cols-3">
          {addons.map((addon) => {
            const Icon = addon.icon;
            return (
              <div key={addon.title} className="gsap-addon-card rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 shadow-card">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <Icon className="h-8 w-8 text-primary" strokeWidth={2.5} />
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${addon.plan === "Pro plan" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                    {addon.plan}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">{addon.title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{addon.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
