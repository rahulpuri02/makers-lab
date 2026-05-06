"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { EASE, scrollRevealProps } from "@/lib/motion";

type VisualKey = "sketch" | "cad" | "schematic" | "fab" | "ship";

type StageBlok = SbBlokData & {
  key: string;
  name: string;
  week: string;
  copy: string;
  visual: VisualKey | string;
};

export type BuildJourneyBlok = SbBlokData & {
  headline?: string;
  subtext?: string;
  stages?: StageBlok[];
};

const fallbackStages: StageBlok[] = [
  {
    _uid: "fb-1",
    component: "journey_stage",
    key: "idea",
    name: "IDEA",
    week: "Week 1 · Concept & Requirements",
    copy: "Define what it does, who it's for, what constraints you have. Write a one-page spec before touching any tool.",
    visual: "sketch",
  },
  {
    _uid: "fb-2",
    component: "journey_stage",
    key: "design",
    name: "DESIGN",
    week: "Week 2 · Engineering Design & CAD",
    copy: "Model every component in 3D before cutting a single piece. Simulate stress, fit, and clearance.",
    visual: "cad",
  },
  {
    _uid: "fb-3",
    component: "journey_stage",
    key: "electronics",
    name: "ELECTRONICS",
    week: "Week 3 · Circuits & Firmware",
    copy: "Design your schematic, lay out your PCB, write your firmware. Wire it. Debug it. Make it reliable.",
    visual: "schematic",
  },
  {
    _uid: "fb-4",
    component: "journey_stage",
    key: "fabrication",
    name: "FABRICATION",
    week: "Week 4 · Make It Physical",
    copy: "3D print enclosures. CNC machine brackets. Hand-finish surfaces. Real tolerances. Real assembly.",
    visual: "fab",
  },
  {
    _uid: "fb-5",
    component: "journey_stage",
    key: "ship",
    name: "SHIP",
    week: "Week 5 · Present & Document",
    copy: "Demo to the cohort. Document everything. This goes in your portfolio. It's yours to keep.",
    visual: "ship",
  },
];

function StageVisual({ kind }: { kind: VisualKey | string }) {
  if (kind === "sketch") {
    return (
      <svg viewBox="0 0 320 220" className="h-full w-full text-accent-cyan/80" aria-hidden>
        <path
          d="M20 180 Q80 40 160 100 T300 60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <rect x="40" y="120" width="120" height="70" fill="none" stroke="currentColor" strokeWidth="1" rx="4" />
        <path d="M200 140 L260 90 L280 150 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === "cad") {
    return (
      <svg viewBox="0 0 320 220" className="h-full w-full text-accent-blue/90" aria-hidden>
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M40 160 L120 80 L220 100 L180 180 Z" />
          <path d="M120 80 L120 160 M220 100 L220 180" opacity="0.6" />
          <circle cx="90" cy="130" r="24" />
        </g>
      </svg>
    );
  }
  if (kind === "schematic") {
    return (
      <svg viewBox="0 0 320 220" className="h-full w-full text-accent-cyan/90" aria-hidden>
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <path d="M40 110 H120" />
          <rect x="120" y="90" width="40" height="40" />
          <path d="M160 110 H240" />
          <path d="M240 90 V150" />
          <path d="M200 150 H280" />
        </g>
        <circle cx="40" cy="110" r="4" fill="currentColor" />
        <circle cx="280" cy="150" r="4" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "fab") {
    return (
      <svg viewBox="0 0 320 220" className="h-full w-full text-accent-purple/90" aria-hidden>
        <g stroke="currentColor" strokeWidth="1" fill="none">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M50 ${30 + i * 22} H270`}
              opacity={0.35 + i * 0.08}
            />
          ))}
          <rect x="100" y="60" width="120" height="100" rx="6" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full text-accent-cyan/80" aria-hidden>
      <defs>
        <linearGradient id="ped" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="190" rx="90" ry="14" fill="url(#ped)" />
      <rect x="120" y="70" width="80" height="90" rx="10" fill="rgba(59,130,246,0.15)" stroke="currentColor" />
      <circle cx="160" cy="50" r="8" fill="currentColor" />
    </svg>
  );
}

interface RenderProps {
  reduced: boolean | null;
  headline: string;
  subtext: string;
  stages: StageBlok[];
  rootProps: Record<string, string | undefined>;
  blokPresent: boolean;
}

function BuildJourneyMobile({
  reduced,
  headline,
  subtext,
  stages,
  rootProps,
  blokPresent,
}: RenderProps) {
  return (
    <section
      id="journey"
      className="scroll-mt-20 py-14 px-4 md:scroll-mt-24 md:py-20 md:px-6"
      aria-labelledby="journey-title"
      {...rootProps}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>
        <h2 id="journey-title" className="sr-only">
          Build journey
        </h2>
        <div className="flex flex-col gap-8">
          {stages.map((s, i) => (
            <motion.article
              key={s._uid}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: reduced ? 0 : 0.05 * i, duration: 0.5, ease: EASE }}
              className="rounded-2xl border border-[var(--border)] bg-bg-surface p-6"
              {...(blokPresent ? storyblokEditable(s) : {})}
            >
              <p className="font-mono text-xs text-text-muted">{s.week}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-text-primary">
                {s.name}
              </h3>
              <div className="mt-4 h-40 rounded-xl border border-[var(--border)] bg-bg-elevated/50 p-4">
                <StageVisual kind={s.visual} />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {s.copy}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuildJourneyDesktop({
  reduced,
  headline,
  subtext,
  stages,
  rootProps,
}: RenderProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
    layoutEffect: false,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const raw = Math.floor(v * stages.length);
    const max = stages.length - 1;
    const idx = Math.min(max, Math.max(0, raw >= stages.length ? max : raw));
    setActive(idx);
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="journey"
      className="scroll-mt-20 py-14 md:scroll-mt-24 md:py-20"
      aria-labelledby="journey-title-desktop"
      {...rootProps}
    >
      <div className="mx-auto mb-10 max-w-6xl px-4 md:mb-14 md:px-6">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>
        <h2 id="journey-title-desktop" className="sr-only">
          Build journey stages
        </h2>
      </div>

      <div ref={sectionRef} className="relative h-[500vh]">
        <div className="sticky top-0 flex h-[100vh] items-center">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,260px)_1fr] gap-12 px-6">
            <div className="flex flex-col justify-center border-r border-[var(--border)] pr-10">
              <p className="font-mono text-5xl font-bold text-gradient-stat">
                {String(active + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary">
                {stages[active].name}
              </p>
              <p className="mt-2 font-mono text-sm text-text-muted">
                {stages[active].week}
              </p>
              <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-bg-elevated ring-1 ring-[var(--border)]">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan"
                  style={{ width: progressWidth }}
                />
              </div>
            </div>

            <div className="flex items-center">
              <div className="relative w-full rounded-2xl border border-[var(--border)] bg-bg-surface/90 p-8 backdrop-blur-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stages[active]._uid}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <div className="relative h-[320px] overflow-hidden rounded-xl border border-[var(--border)] bg-bg-elevated/40 p-6">
                      <StageVisual kind={stages[active].visual} />
                    </div>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
                      {stages[active].copy}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BuildJourney({ blok }: { blok?: BuildJourneyBlok }) {
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const headline =
    blok?.headline ?? "From napkin sketch to working product";
  const subtext =
    blok?.subtext ??
    "Every project follows the same arc. Every time, it gets faster.";
  const stages = blok?.stages?.length ? blok.stages : fallbackStages;
  const rootProps = blok ? storyblokEditable(blok) : {};
  const blokPresent = !!blok;

  const props: RenderProps = {
    reduced,
    headline,
    subtext,
    stages,
    rootProps,
    blokPresent,
  };

  if (isMobile) {
    return <BuildJourneyMobile {...props} />;
  }
  return <BuildJourneyDesktop {...props} />;
}
