"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { animate, stagger } from "motion";

import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { GridBackground } from "@/components/ui/grid-background";

export function HeroSection() {
  useEffect(() => {
    animate([
      [
        ".gsap-hero-heading",
        { y: [56, 0], opacity: [0, 1] },
        { duration: 0.9, delay: 0.1, ease: [0.25, 1, 0.5, 1] },
      ],
      [
        ".gsap-hero-desc",
        { y: [28, 0], opacity: [0, 1] },
        { duration: 0.7, at: ">-0.55", ease: [0.33, 1, 0.68, 1] },
      ],
      [
        ".gsap-hero-btn",
        { y: [20, 0], opacity: [0, 1] },
        {
          duration: 0.55,
          at: ">-0.5",
          delay: stagger(0.12),
          ease: [0.33, 1, 0.68, 1],
        },
      ],
      [
        ".gsap-hero-male",
        { x: [-60, 0], opacity: [0, 1] },
        { duration: 0.9, at: "<", ease: [0.25, 1, 0.5, 1] },
      ],
      [
        ".gsap-hero-female",
        { x: [60, 0], opacity: [0, 1] },
        { duration: 0.9, at: "<", ease: [0.25, 1, 0.5, 1] },
      ],
      [
        ".gsap-hero-bubble",
        { scale: [0.6, 1], opacity: [0, 1] },
        { duration: 0.5, at: ">-0.1", ease: [0.34, 1.56, 0.64, 1] },
      ],
    ]);
  }, []);

  return (
    <section className="relative min-h-[calc(100dvh-var(--promo-height))] flex flex-col items-center justify-center text-center pt-24 sm:pt-3 pb-16 px-4 overflow-hidden">
      <Spotlight />
      <GridBackground>
        <div className="relative z-10 flex items-end justify-center max-w-[1600px] mx-auto w-full">
          {/* Male character — left */}
          <div className="gsap-hero-male hidden lg:block flex-shrink-0 self-end select-none pointer-events-none -mr-12">
            <Image
              src="/George.png"
              alt="George"
              width={384}
              height={496}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>

          {/* Centre content */}
          <div className="flex-1 min-w-0 max-w-2xl mx-auto px-4 sm:px-8 pb-10 sm:pt-12">
            <h1 className="gsap-hero-heading font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.04] tracking-tight text-slate-950 dark:text-white">
              Your school deserves better than{" "}
              <span className="gradient-text">a spreadsheet.</span>
            </h1>

            <p className="gsap-hero-desc mt-7 text-lg sm:text-xl leading-8 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Fees, attendance, payroll and a parent app for Malaysian tuition
              and enrichment centres. Run every branch from one login, with your
              student data never shared with other centres.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/pricing" className="gsap-hero-btn">
                <Button className="h-12 px-8 text-[15px] font-semibold rounded-full">
                  Start for Free
                </Button>
              </Link>
              <Link href="/features" className="gsap-hero-btn">
                <Button
                  variant="secondary"
                  className="h-12 px-6 sm:px-8 text-[15px] rounded-full"
                >
                  Explore Features <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Female character — right */}
          <div className="gsap-hero-female hidden lg:block flex-shrink-0 self-end select-none -ml-12 relative">
            {/* WhatsApp chat bubble */}
            <a
              href="https://wa.me/60199692350"
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-hero-bubble pointer-events-auto absolute -top-32 right-12 z-20 select-none"
              aria-label="Chat with us on WhatsApp"
            >
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700 w-44 animate-[float_4s_ease-in-out_infinite]">
                <p className="text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                  Hi! Questions about setting up? <br />
                  Chat with us 👋
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-[11px] font-bold text-white">
                    WhatsApp us
                  </span>
                </div>
                {/* Tail pointing downward toward Janet */}
                <div className="absolute -bottom-2 left-6 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white dark:border-t-slate-800" />
              </div>
            </a>

            <Image
              src="/Janet.png"
              alt="Janet"
              width={384}
              height={496}
              className="object-contain drop-shadow-2xl pointer-events-none"
              priority
            />
          </div>
        </div>
      </GridBackground>
    </section>
  );
}
