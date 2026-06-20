"use client";

import { useEffect } from "react";
import { Lock, Cloud, Shield, Clock, MapPin } from "lucide-react";
import { animate, inView, stagger } from "motion";

const trustBadges = [
  { icon: Lock, label: "Enterprise-grade security" },
  { icon: Cloud, label: "Malaysia cloud infrastructure" },
  // { icon: Shield, label: "PDPA compliant" },
  { icon: Clock, label: "99.9% uptime SLA" },
  { icon: MapPin, label: "Locally supported" },
];

export function TrustBadgesSection() {
  useEffect(() => {
    return inView(
      ".gsap-trust-row",
      () => {
        animate(
          document.querySelectorAll(".gsap-trust-badge"),
          { y: [20, 0], opacity: [0, 1] },
          { duration: 0.5, delay: stagger(0.07), ease: [0.34, 1.48, 0.64, 1] },
        );
      },
      { margin: "0px 0px -14% 0px" },
    );
  }, []);

  return (
    <section className="border-t border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-6">
          Built with enterprise trust in mind
        </p>
        <div className="gsap-trust-row flex flex-wrap justify-center gap-3">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div key={label} className="gsap-trust-badge trust-badge">
              <Icon className="h-4 w-4 text-accent shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
