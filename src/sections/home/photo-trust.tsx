import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const points = [
  "Replaces spreadsheets, WhatsApp groups and manual invoicing",
  "Works for 10 students or 10,000 — scales with your business",
  "One subscription covers all staff, branches and business functions",
  "Local customer support that understands your industry",
];

const photos = [
  {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80&auto=format&fit=crop",
    alt: "Coach and student one-on-one session",
    mt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1757193714692-44cdf07a5377?q=80&w=1770&auto=format&fit=crop",
    alt: "Students celebrating learning achievement",
    mt: "mt-6",
  },
  {
    src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80&auto=format&fit=crop",
    alt: "Group fitness training class",
    mt: "-mt-3",
    h: "h-40",
  },
  {
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80&auto=format&fit=crop",
    alt: "Students studying together",
    mt: "mt-3",
    h: "h-40",
  },
];

export function PhotoTrustSection() {
  return (
    <section className="bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-3">
            {photos.map((p, i) => (
              <div
                key={i}
                className={`relative ${p.h ?? "h-48"} rounded-2xl overflow-hidden ${p.mt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Why businesses choose Zonnetix
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white leading-snug">
              Run every aspect of your training business with total clarity
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-500 dark:text-slate-400">
              Zonnetix was purpose-built for coaching and education businesses
              in Malaysia — not adapted from generic HR or CRM software. Every
              feature, every workflow and every report is designed for the way
              training businesses actually operate.
            </p>
            <ul className="mt-7 space-y-3.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/pricing">
                <Button className="h-11 px-7">
                  See pricing <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
