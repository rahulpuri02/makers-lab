"use client";

import { motion, useReducedMotion } from "framer-motion";
import { StatItem } from "@/components/ui/StatItem";
import { scrollRevealProps } from "@/lib/motion";

const stats = [
  {
    value: 40 as const,
    label: "Classes",
    sublabel: "Structured curriculum",
  },
  {
    value: 10 as const,
    label: "Real Projects",
    sublabel: "You ship, you learn",
  },
  {
    value: 3 as const,
    label: "Disciplines",
    sublabel: "Electronics + Design + Fabrication",
  },
  {
    value: 1 as const,
    label: "Capstone",
    sublabel: "AI-powered Robotic Arm",
  },
];

export function StatsBar() {
  const reduced = useReducedMotion();

  return (
    <motion.div {...scrollRevealProps(reduced)} className="border-y border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-px bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-bg-surface px-5 py-7 sm:px-6 sm:py-8 md:py-9"
            >
              <StatItem
                value={s.value}
                label={s.label}
                sublabel={s.sublabel}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
