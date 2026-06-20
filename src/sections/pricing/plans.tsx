"use client";

import { useEffect } from "react";
import { Check, Zap } from "lucide-react";
import { animate, inView, stagger } from "motion";

import { Button } from "@/components/ui/button";

const plans = [
  {
    key: "free",
    name: "Free",
    tagline: "Best for small centres starting out",
    monthlyPrice: "RM 0",
    yearlyPrice: "RM 0",
    highlight: false,
    cta: "Start Free",
    perks: ["Up to 15 students", "Up to 2 teachers", "Up to 2 classes", "1 branch", "Basic finance"],
  },
  {
    key: "pro",
    name: "Pro",
    tagline: "Most popular for growing centres",
    monthlyPrice: "RM 350",
    yearlyPrice: "RM 3,500",
    yearlyNote: "Save RM 700",
    highlight: true,
    cta: "Start Pro",
    perks: ["Unlimited students", "Unlimited teachers", "Unlimited classes", "Unlimited branches", "Attendance & reporting", "Email notifications"],
  },
  {
    key: "max",
    name: "Max",
    tagline: "Full suite for large chains",
    monthlyPrice: "RM 750",
    yearlyPrice: "RM 7,500",
    yearlyNote: "Save RM 1,500",
    highlight: false,
    cta: "Start Max",
    perks: ["Everything in Pro", "Leave management", "Calendar view", "PDF/Excel exports", "WhatsApp notifications", "Advanced analytics", "AI Chatbot (beta)", "Priority support"],
  },
];

interface Props { period: "monthly" | "yearly"; }

export function PlansSection({ period }: Props) {
  useEffect(() => {
    return inView(
      ".gsap-plans-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-plan-card"),
          { y: [60, 0], opacity: [0, 1], scale: [0.95, 1] },
          { duration: 0.7, delay: stagger(0.15), ease: [0.34, 1.44, 0.64, 1] },
        );
      },
      { margin: "0px 0px -20% 0px" },
    );
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
      <div className="gsap-plans-grid grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.key}
            className={`gsap-plan-card relative rounded-2xl p-8 transition-all duration-300 ${plan.highlight ? "bg-primary text-primary-foreground shadow-lg ring-2 ring-primary/40" : "border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-card"}`}
          >
            {plan.highlight && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-secondary-foreground shadow-sm">
                  <Zap className="h-3 w-3" />
                  Most Popular
                </div>
              </div>
            )}

            <div className="mb-6">
              <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${plan.highlight ? "text-primary-foreground/70" : "text-slate-400 dark:text-slate-500"}`}>{plan.name}</p>
              <div className="flex items-baseline gap-1.5">
                <span className={`font-display text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-950 dark:text-white"}`}>
                  {period === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                {plan.key !== "free" && (
                  <span className={`text-sm ${plan.highlight ? "text-primary-foreground/60" : "text-slate-400"}`}>
                    /{period === "monthly" ? "mo" : "yr"}
                  </span>
                )}
              </div>
              {"yearlyNote" in plan && period === "yearly" && plan.yearlyNote && (
                <p className={`text-xs mt-1 font-semibold ${plan.highlight ? "text-primary-foreground/70" : "text-green-600 dark:text-green-400"}`}>{plan.yearlyNote}</p>
              )}
              <p className={`mt-2 text-sm ${plan.highlight ? "text-primary-foreground/70" : "text-slate-500 dark:text-slate-400"}`}>{plan.tagline}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.perks.map((perk) => (
                <li key={perk} className={`flex items-center gap-2.5 text-sm ${plan.highlight ? "text-primary-foreground/90" : "text-slate-600 dark:text-slate-300"}`}>
                  <Check className={`h-4 w-4 shrink-0 ${plan.highlight ? "text-primary-foreground/70" : "text-primary"}`} />
                  {perk}
                </li>
              ))}
            </ul>

            <Button
              className={`w-full h-11 font-semibold ${plan.highlight ? "bg-primary-foreground text-primary hover:opacity-90" : plan.key === "free" ? "bg-primary text-primary-foreground hover:opacity-85" : ""}`}
              variant={plan.key !== "free" && !plan.highlight ? "secondary" : "primary"}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
