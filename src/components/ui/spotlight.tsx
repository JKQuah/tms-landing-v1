"use client";
import { useEffect, useRef } from "react";

export function Spotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current?.parentElement as HTMLElement | null;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const { left, top } = el.getBoundingClientRect();
      ref.current?.style.setProperty("--sx", `${e.clientX - left}px`);
      ref.current?.style.setProperty("--sy", `${e.clientY - top}px`);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-0 ${className ?? ""}`}
      style={
        {
          "--sx": "50%",
          "--sy": "35%",
          // Two-layer torch: tight bright white-yellow core + wide amber halo
          background: [
            "radial-gradient(160px circle at var(--sx) var(--sy), oklch(0.98 0.14 88 / 0.55) 0%, oklch(0.92 0.20 80 / 0.20) 55%, transparent 100%)",
            "radial-gradient(480px circle at var(--sx) var(--sy), oklch(0.85 0.22 72 / 0.22) 0%, oklch(0.72 0.18 58 / 0.10) 45%, transparent 70%)",
          ].join(", "),
        } as React.CSSProperties
      }
    />
  );
}
