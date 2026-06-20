"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  GraduationCap,
  Music,
  Dumbbell,
  UserCheck,
  Globe,
  Palette,
} from "lucide-react";
import { animate, inView, stagger } from "motion";

const useCases = [
  {
    icon: GraduationCap,
    title: "Tuition Centres",
    description:
      "Multi-branch student management, exam-level grouping, parent billing and real-time attendance tracking.",
    photo:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=75&auto=format&fit=crop",
    tag: "Education",
  },
  {
    icon: Music,
    title: "Music Schools",
    description:
      "Individual and group lesson scheduling, instrument tracking, recital planning and teacher pay by session.",
    photo:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=75&auto=format&fit=crop",
    tag: "Arts",
  },
  {
    icon: Dumbbell,
    title: "Sports Academies",
    description:
      "Training session management, player development logs, team rosters and membership-based billing.",
    photo:
      "https://images.unsplash.com/photo-1540539234-c14a20fb7c7b?w=600&q=75&auto=format&fit=crop",
    tag: "Sports",
  },
  {
    icon: UserCheck,
    title: "Personal Coaching",
    description:
      "One-on-one session booking, client progress tracking, automated invoicing and coach availability management.",
    photo:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=75&auto=format&fit=crop",
    tag: "Coaching",
  },
  {
    icon: Globe,
    title: "Language Schools",
    description:
      "Level-based course management, certification tracking, group and private class scheduling.",
    photo:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=75&auto=format&fit=crop",
    tag: "Language",
  },
  {
    icon: Palette,
    title: "Arts & Dance Studios",
    description:
      "Class timetables, costume and equipment inventory, performance planning and workshop registration.",
    photo:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=75&auto=format&fit=crop",
    tag: "Arts",
  },
];

export function UseCasesSection() {
  useEffect(() => {
    return inView(
      ".gsap-usecases-grid",
      () => {
        animate(
          document.querySelectorAll(".gsap-usecase-card"),
          { y: [48, 0], opacity: [0, 1] },
          { duration: 0.65, delay: stagger(0.08), ease: [0.33, 1, 0.68, 1] },
        );
      },
      { margin: "0px 0px -18% 0px" },
    );
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            Built for every industry
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
            Whatever you teach or train, Zonnetix adapts to you
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400">
            One platform, every coaching and education business model.
          </p>
        </div>

        <div className="gsap-usecases-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {useCases.map((uc) => {
            const Icon = uc.icon;
            return (
              <div
                key={uc.title}
                className="gsap-usecase-card group relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={uc.photo}
                    alt={uc.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-full border border-slate-200/60 dark:border-slate-700/60">
                      {uc.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {uc.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
