"use client";

import { animate, useInView, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/lib/motion";

export interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export function StatItem({
  value,
  suffix = "",
  label,
  sublabel,
}: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const unsub = mv.on("change", (v) => setDisplay(Math.round(v)));
    const ctrl = animate(mv, value, {
      duration: 1.5,
      ease: EASE,
    });
    return () => {
      ctrl.stop();
      unsub();
    };
  }, [inView, mv, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-[clamp(2.25rem,8vw,3rem)] font-bold leading-none text-gradient-stat">
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-base font-semibold text-text-primary">{label}</p>
      <p className="mt-1 font-mono text-[0.8rem] leading-snug text-text-muted">
        {sublabel}
      </p>
    </div>
  );
}
