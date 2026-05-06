"use client";

import { motion, useReducedMotion } from "framer-motion";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { StatItem } from "@/components/ui/StatItem";
import { scrollRevealProps } from "@/lib/motion";

type StatItemBlok = SbBlokData & {
  value: number | string;
  label: string;
  sublabel: string;
};

export type StatsBarBlok = SbBlokData & {
  items?: StatItemBlok[];
};

const fallbackItems: StatItemBlok[] = [
  {
    _uid: "fb-1",
    component: "stat_item",
    value: 40,
    label: "Classes",
    sublabel: "Structured curriculum",
  },
  {
    _uid: "fb-2",
    component: "stat_item",
    value: 10,
    label: "Real Projects",
    sublabel: "You ship, you learn",
  },
  {
    _uid: "fb-3",
    component: "stat_item",
    value: 3,
    label: "Disciplines",
    sublabel: "Electronics + Design + Fabrication",
  },
  {
    _uid: "fb-4",
    component: "stat_item",
    value: 1,
    label: "Capstone",
    sublabel: "AI-powered Robotic Arm",
  },
];

export function StatsBar({ blok }: { blok?: StatsBarBlok }) {
  const reduced = useReducedMotion();
  const items = blok?.items?.length ? blok.items : fallbackItems;
  const editable = blok ? storyblokEditable(blok) : {};

  return (
    <motion.div
      {...scrollRevealProps(reduced)}
      className="border-y border-[var(--border)]"
      {...editable}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-px bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <div
              key={s._uid}
              className="bg-bg-surface px-5 py-7 sm:px-6 sm:py-8 md:py-9"
              {...(blok ? storyblokEditable(s) : {})}
            >
              <StatItem
                value={Number(s.value)}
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
