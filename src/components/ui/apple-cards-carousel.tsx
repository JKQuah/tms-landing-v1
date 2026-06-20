"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface CarouselCard {
  id: string;
  src: string;
  alt: string;
  label: string;
  headline: string;
  content: React.ReactNode;
  tint?: string;
}

interface Props {
  cards: CarouselCard[];
  initialScroll?: number;
}

export function AppleCardsCarousel({ cards, initialScroll = 0 }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCard, setActiveCard] = useState<CarouselCard | null>(null);

  /* ── scroll state ── */
  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = initialScroll;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll, initialScroll]);

  function scrollBy(dir: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  }

  /* ── open / close overlay ── */
  function openCard(card: CarouselCard) {
    setActiveCard(card);
    document.body.style.overflow = "hidden";
  }

  const closeCard = useCallback(() => {
    setActiveCard(null);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && activeCard) closeCard();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCard, closeCard]);

  return (
    <div className="relative pb-14">
      {/* ── horizontal scroll track ── */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden snap-x snap-mandatory pr-4 sm:pr-6 lg:pr-8"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {cards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => openCard(card)}
            className="snap-start shrink-0 rounded-3xl overflow-hidden relative w-72 md:w-80 group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={`Open: ${card.headline}`}
            style={{ height: "30rem", animationDelay: `${i * 0.06}s` }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 288px, 320px"
            />
            {/* tint + gradient */}
            {card.tint && (
              <div className="absolute inset-0 mix-blend-multiply" style={{ background: card.tint, opacity: 0.55 }} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* top label */}
            <div className="absolute bottom-20 left-5 ">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                {card.label}
              </span>
            </div>

            {/* bottom title */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="font-display text-lg font-bold text-white leading-snug text-left">
                {card.headline}
              </p>
            </div>

            {/* hover ring */}
            <div className="absolute inset-0 ring-inset ring-white/0 group-hover:ring-white/20 group-hover:ring-1 rounded-3xl transition-all duration-300" />
          </button>
        ))}
      </div>

      {/* ── expanded overlay ── */}
      <AnimatePresence
        onExitComplete={() => {
          document.body.style.overflow = "";
        }}
      >
        {activeCard && (
          <motion.div
            key="overlay"
            initial={{ y: "6%", opacity: 0, scale: 0.97 }}
            animate={{ y: "0%", opacity: 1, scale: 1 }}
            exit={{ y: "4%", opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[200] overflow-y-auto bg-white dark:bg-slate-950 will-change-transform"
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.headline}
          >
            {/* close button */}
            <button
              onClick={closeCard}
              className="fixed top-5 right-5 z-[201] flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/60 dark:bg-white/10 backdrop-blur-md text-white transition-colors hover:bg-slate-900/80 dark:hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* hero image */}
            <div className="relative h-[55vh] md:h-[60vh] w-full shrink-0">
              <Image
                src={activeCard.src}
                alt={activeCard.alt}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-slate-950" />
            </div>

            {/* content */}
            <div className="mx-auto max-w-2xl px-6 pb-20 -mt-10 relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                {activeCard.label}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1 mb-5 leading-tight">
                {activeCard.headline}
              </h2>
              <div className="prose prose-slate dark:prose-invert prose-base max-w-none">
                {activeCard.content}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
