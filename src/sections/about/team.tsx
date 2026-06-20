"use client";

import { useEffect } from "react";
import { animate, inView, stagger } from "motion";

const team = [
  { name: "Amir Hakim", role: "Co-founder & CEO", bio: "Former tuition centre operator who spent years fighting spreadsheets and WhatsApp group chaos. Built Zonnetix to solve the pain he lived every day.", initials: "AH", accent: "bg-primary/10 text-primary" },
  { name: "Liyana Razak", role: "Co-founder & CTO", bio: "Full-stack engineer with a decade of experience building SaaS platforms. Passionate about making enterprise-grade software accessible to SMEs.", initials: "LR", accent: "bg-secondary/10 text-secondary-foreground" },
  { name: "Darren Ng", role: "Head of Product", bio: "Education-technology product lead who has shipped tools used by thousands of learners across Southeast Asia. Obsessed with reducing cognitive load.", initials: "DN", accent: "bg-accent/10 text-accent" },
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

        <div className="gsap-team-grid grid gap-6 sm:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="gsap-team-card rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 shadow-card text-center">
              <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold font-display ${member.accent}`}>
                {member.initials}
              </div>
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
