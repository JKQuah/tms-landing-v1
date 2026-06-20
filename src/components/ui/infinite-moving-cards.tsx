"use client";
import Image from "next/image";
import { Star } from "lucide-react";

export interface MovingTestimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  tag: string;
}

export function InfiniteMovingCards({
  items,
  duration = 65,
}: {
  items: MovingTestimonial[];
  duration?: number;
}) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className="flex w-max gap-5 group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${duration}s linear infinite` }}
      >
        {[...items, ...items].map((item, i) => (
          <article
            key={i}
            className="w-[340px] shrink-0 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-6 hover:bg-white/[0.07] transition-colors duration-200"
          >
            <header className="flex items-center justify-between mb-4">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 border border-slate-700/80 px-2 py-0.5 rounded-full">
                {item.tag}
              </span>
            </header>
            <p className="text-[13.5px] leading-[1.85] text-slate-300 mb-5">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 rounded-full overflow-hidden shrink-0 bg-slate-700">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-white">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
