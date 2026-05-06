"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BookOpen, Bug, Play, Wrench, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EASE, scrollRevealProps } from "@/lib/motion";

type IconKey = "BookOpen" | "Play" | "Wrench" | "Bug";
const iconMap: Record<IconKey, LucideIcon> = {
  BookOpen,
  Play,
  Wrench,
  Bug,
};

type PhaseBlok = SbBlokData & {
  n: string;
  duration: string;
  title: string;
  icon: IconKey | string;
  body: string;
};

export type HowItWorksBlok = SbBlokData & {
  headline?: string;
  subtext?: string;
  phases?: PhaseBlok[];
};

const fallbackPhases: PhaseBlok[] = [
  {
    _uid: "fb-1",
    component: "phase_card",
    n: "01",
    duration: "15 min",
    title: "Theory",
    icon: "BookOpen",
    body: "The minimum you need to understand why before you build. No fluff. No filler.",
  },
  {
    _uid: "fb-2",
    component: "phase_card",
    n: "02",
    duration: "10 min",
    title: "Live Demo",
    icon: "Play",
    body: "Watch it work. See it fail. Understand the gap between theory and reality.",
  },
  {
    _uid: "fb-3",
    component: "phase_card",
    n: "03",
    duration: "60 min",
    title: "Build",
    icon: "Wrench",
    body: "Hands on the tools. No shortcuts. Real materials. Real problems. Real solutions.",
  },
  {
    _uid: "fb-4",
    component: "phase_card",
    n: "04",
    duration: "15 min",
    title: "Debug & Think",
    icon: "Bug",
    body: "What broke? Why? What would you do differently? This is where real learning happens.",
  },
];

export function HowItWorks({ blok }: { blok?: HowItWorksBlok }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 35%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const headline = blok?.headline ?? "How every class is structured";
  const subtext =
    blok?.subtext ??
    "A four-phase system designed to go from concept to working prototype — every single session.";
  const phases = blok?.phases?.length ? blok.phases : fallbackPhases;
  const editable = blok ? storyblokEditable(blok) : {};

  const Icon = (key: string) => iconMap[(key as IconKey) ?? "BookOpen"] ?? BookOpen;

  return (
    <SectionWrapper id="how" className="px-4 md:px-6" {...editable}>
      <div ref={ref} className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>

        {/* Desktop timeline */}
        <div className="relative mt-4 hidden md:block">
          <svg
            className="absolute left-0 right-0 top-14 h-4 w-full text-accent-blue/40"
            viewBox="0 0 1000 8"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M 40 4 L 960 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="grid grid-cols-4 gap-6">
            {phases.map((p, i) => {
              const PIcon = Icon(p.icon);
              return (
                <motion.article
                  key={p._uid}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    delay: reduced ? 0 : 0.08 * i,
                    duration: 0.55,
                    ease: EASE,
                  }}
                  className="relative rounded-2xl border border-[var(--border)] bg-bg-surface/80 p-5 backdrop-blur-md"
                  {...(blok ? storyblokEditable(p) : {})}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-muted">{p.n}</span>
                    <span className="rounded-full bg-bg-elevated px-2 py-0.5 font-mono text-[0.7rem] text-text-muted ring-1 ring-[var(--border)]">
                      {p.duration}
                    </span>
                  </div>
                  <PIcon className="mb-2 h-6 w-6 text-accent-cyan" aria-hidden />
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {p.body}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="relative mt-6 flex min-h-[480px] flex-col gap-6 md:hidden">
          <svg
            className="absolute left-6 top-0 h-full w-3 overflow-visible"
            viewBox="0 0 8 800"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M 4 0 L 4 800"
              fill="none"
              stroke="rgba(59,130,246,0.35)"
              strokeWidth="2"
              style={{ pathLength }}
            />
          </svg>
          {phases.map((p, i) => {
            const PIcon = Icon(p.icon);
            return (
              <motion.article
                key={p._uid}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduced ? 0 : 0.06 * i, duration: 0.5, ease: EASE }}
                className="relative ml-12 rounded-2xl border border-[var(--border)] bg-bg-surface p-5"
                {...(blok ? storyblokEditable(p) : {})}
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-text-muted">{p.n}</span>
                  <span className="rounded-full bg-bg-elevated px-2 py-0.5 font-mono text-[0.7rem] text-text-muted">
                    {p.duration}
                  </span>
                </div>
                <PIcon className="mb-2 h-6 w-6 text-accent-cyan" />
                <h3 className="font-display text-base font-semibold text-text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">{p.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
