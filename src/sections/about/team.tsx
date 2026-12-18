"use client";

import { useEffect } from "react";
import { animate, inView, stagger } from "motion";

const team = [
  { name: "Admellis", role: "Founder & CEO", bio: "Sets where Zonnetix is heading, and spends time with centre owners to make sure it solves the problems they actually have.", avatar: "/avatars/ceo.svg" },
  { name: "Olzzonne", role: "Co-founder & CTO", bio: "Leads engineering and keeps the platform fast, secure and available, so centres can rely on it every day.", avatar: "/avatars/cto.svg" },
  { name: "Daniel", role: "Head of Product", bio: "Turns feedback from centre owners, teachers and parents into what ships next, and keeps every screen simple to use.", avatar: "/avatars/product.svg" },
  { name: "Ellie", role: "Daily Operations", bio: "Gets new centres set up and running smoothly, and looks after the questions that come in each day.", avatar: "/avatars/ops-ellie.svg" },
  { name: "Sara", role: "Daily Operations", bio: "Helps centres with onboarding and moving their data across, so no request goes unanswered.", avatar: "/avatars/ops-sara.svg" },
];

export function TeamSection() {
  useEffect(() => {
    return inView(
      ".gsap-team-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-team-card"),
          { y: [56, 0], opacity: [0, 1] },
          { duration: 0.7, delay: stagger(0.16), ease: [0.34, 1.44, 0.64, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80 section-padding">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">The Team</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">Small team, deep conviction</h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            We are a lean, focused group with direct experience running the kinds of businesses we serve. No outsourced support, no absentee founders.
          </p>
        </div>

        {/* Three across, then the last two centred underneath */}
        <div className="gsap-team-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`gsap-team-card lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""} ${i === team.length - 1 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:mx-0 lg:w-auto" : ""} rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 shadow-card text-center`}
            >
              {/* Sprouts avatars by DiceBear (CC0), saved locally in public/avatars */}
              <img
                src={member.avatar}
                alt=""
                width={80}
                height={80}
                loading="lazy"
                className="mx-auto mb-5 h-20 w-20 rounded-2xl"
              />
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-xs font-medium text-primary mt-0.5 mb-3">{member.role}</p>
              <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
