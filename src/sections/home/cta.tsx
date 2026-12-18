"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { animate, inView } from "motion";

import { Button } from "@/components/ui/button";

const avatars = [
  { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&q=60&auto=format&fit=crop&crop=faces", top: "20%", left: "5%", size: 44 },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&q=60&auto=format&fit=crop&crop=faces", top: "65%", left: "8%", size: 36 },
  { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&q=60&auto=format&fit=crop&crop=faces", top: "35%", right: "6%", size: 40 },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&q=60&auto=format&fit=crop&crop=faces", top: "70%", right: "9%", size: 44 },
];

export function CTASection() {
  useEffect(() => {
    return inView(
      ".gsap-cta-section",
      () => {
        animate(
          document.querySelectorAll(".gsap-cta-content"),
          { y: [36, 0], opacity: [0, 1] },
          { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
        );
      },
      { margin: "0px 0px -16% 0px" },
    );
  }, []);

  return (
    <section className="gsap-cta-section relative section-padding overflow-hidden bg-slate-950">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.86 0.12 95 / 0.14) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(oklch(0.86 0.12 95) 1px, transparent 1px), linear-gradient(90deg, oklch(0.86 0.12 95) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        {avatars.map((avatar, i) => (
          <div
            key={i}
            className="absolute rounded-full overflow-hidden border-2 border-white/10 opacity-40"
            style={{
              top: avatar.top,
              left: "left" in avatar ? (avatar as { left: string }).left : undefined,
              right: "right" in avatar ? (avatar as { right: string }).right : undefined,
              width: avatar.size,
              height: avatar.size,
            }}
          >
            <Image src={avatar.src} alt="" fill className="object-cover" sizes={`${avatar.size}px`} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="gsap-cta-content">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Ready to get started?</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-normal sm:tracking-tight text-white">
            Start managing with clarity and confidence.
          </h2>
          <p className="mt-5 text-lg text-slate-400 max-w-xl mx-auto">
            Join 500+ coaching and education businesses already on Zonnetix. Free forever, upgrade when you grow.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing">
              <Button className="h-12 px-6 sm:px-10 text-[15px] font-semibold rounded-full bg-secondary text-secondary-foreground hover:opacity-90">
                Get Started Free
              </Button>
            </Link>
            <Link href="/features">
              <Button variant="secondary" className="h-12 px-6 sm:px-8 text-[15px] rounded-full border-white/20 bg-white/8 text-white hover:bg-white/15">
                See Features <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <p className="mt-5 text-xs text-slate-500">
            No credit card required &nbsp;·&nbsp; Setup in 10 minutes &nbsp;·&nbsp; Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
