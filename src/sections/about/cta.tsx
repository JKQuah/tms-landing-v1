"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Globe, ArrowRight } from "lucide-react";
import { animate, inView } from "motion";

import { Button } from "@/components/ui/button";

export function AboutCTASection() {
  useEffect(() => {
    return inView(
      ".gsap-about-cta-section",
      () => {
        animate(
          document.querySelectorAll(".gsap-about-cta-content"),
          { y: [36, 0], opacity: [0, 1] },
          { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
        );
      },
      { margin: "0px 0px -14% 0px" },
    );
  }, []);

  return (
    <section className="gsap-about-cta-section relative section-padding overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(var(--primary-rgb),0.18),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="gsap-about-cta-content">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Globe className="h-4 w-4 text-primary" />
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Join Us</p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Let&apos;s build something great together
          </h2>
          <p className="mt-5 text-base text-slate-400 max-w-xl mx-auto">
            Whether you&apos;re a centre owner looking for better tools or someone who wants to be part of what we&apos;re building — we&apos;d love to hear from you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing">
              <Button className="h-12 px-8 bg-primary hover:opacity-90">Start for Free</Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" className="h-12 px-8 bg-white/10 text-white border-white/20 hover:bg-white/15">
                Contact Us <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
