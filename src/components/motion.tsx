"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function StatCounter({
  value,
  suffix = "",
  label,
  tone = "light",
}: {
  value: number;
  suffix?: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  const shown = reduced ? value : display;

  return (
    <div ref={ref} className="text-left">
      <p
        className={cn(
          "font-serif text-[clamp(2rem,4vw,2.9rem)] leading-none tabular-nums",
          tone === "dark" ? "text-ink" : "text-cream",
        )}
      >
        {shown}
        <span aria-hidden>{suffix}</span>
        <span className="sr-only">
          {suffix} {label}
        </span>
      </p>
      <p
        className={cn(
          "mt-3 text-[11px] font-medium uppercase tracking-[0.16em]",
          tone === "dark" ? "text-muted" : "text-cream/65",
        )}
      >
        {label}
      </p>
    </div>
  );
}

export function Marquee({ items, id }: { items: readonly string[]; id?: string }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="marquee-mask group relative overflow-hidden border-y border-line/80 bg-white/60 py-5"
      aria-label={id ?? "Life sciences specialisms"}
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 text-[13px] font-medium uppercase tracking-[0.22em] text-ink-soft"
            aria-hidden={index >= items.length}
          >
            {item}
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
