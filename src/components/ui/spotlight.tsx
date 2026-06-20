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
          background:
            "radial-gradient(700px circle at var(--sx) var(--sy), oklch(0.86 0.12 95 / 0.11) 0%, oklch(0.78 0.16 68 / 0.05) 45%, transparent 70%)",
        } as React.CSSProperties
      }
    />
  );
}
