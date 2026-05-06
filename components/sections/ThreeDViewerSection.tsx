"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Suspense } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkeletonLoader } from "@/components/three/SkeletonLoader";
import { useTheme } from "@/components/providers/ThemeProvider";
import { scrollRevealProps, staggerContainer, staggerItem } from "@/lib/motion";

const RoboticArmViewer = dynamic(
  () => import("@/components/three/RoboticArmViewer"),
  {
    ssr: false,
    loading: () => (
      <SkeletonLoader className="h-[min(42dvh,380px)] min-h-[248px] w-full sm:min-h-[300px] md:min-h-[480px]" />
    ),
  }
);

const specs: {
  emoji: string;
  value: string;
  description: string;
}[] = [
  {
    emoji: "⚙️",
    value: "6 DOF",
    description: "Six degrees of freedom. Full range of motion.",
  },
  {
    emoji: "👁️",
    value: "Computer Vision",
    description: "TensorFlow Lite object detection at 15fps.",
  },
  {
    emoji: "🖥️",
    value: "Custom PCB",
    description: "Designed in KiCad by students.",
  },
  {
    emoji: "🖨️",
    value: "3D Printed",
    description: "Every structural part. Custom tolerances.",
  },
  {
    emoji: "💾",
    value: "FPGA Control",
    description: "Real-time control loop on FPGA hardware.",
  },
  {
    emoji: "📂",
    value: "Open Source",
    description: "Full code and CAD files on GitHub.",
  },
];

export function ThreeDViewerSection() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";

  const sectionClass = isLight
    ? "relative overflow-hidden bg-bg-base py-14 text-text-primary md:py-20"
    : "relative overflow-hidden bg-[#0A0A0B] py-14 text-text-primary md:py-20";

  const specCardClass = isLight
    ? "flex gap-4 rounded-2xl border border-[var(--border)] bg-bg-elevated p-4 shadow-[var(--shadow-sm)]"
    : "flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md";

  const specTitleClass = isLight
    ? "font-display text-lg font-bold text-text-primary"
    : "font-display text-lg font-bold text-white";

  const specDescClass = isLight
    ? "mt-1 text-sm leading-relaxed text-text-secondary"
    : "mt-1 text-sm leading-relaxed text-white/60";

  return (
    <section
      className={sectionClass}
      aria-label="Capstone robotic arm viewer and specifications"
    >
      {!isLight ? (
        <div className="pointer-events-none absolute inset-0 noise-overlay noise-overlay-strong" />
      ) : null}
      <div className="relative z-[1] mx-auto max-w-6xl px-4 md:px-6">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader
            align="center"
            headline="The Capstone Project"
            subtext="The AI Robotic Arm. Built entirely by students. Every component — designed, fabricated, coded."
          />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div className="flex min-h-0 flex-col lg:min-h-[620px]">
            <Suspense
              fallback={
                <SkeletonLoader className="min-h-[248px] flex-1 w-full sm:min-h-[300px] md:min-h-[480px] lg:min-h-[620px]" />
              }
            >
              <RoboticArmViewer />
            </Suspense>
          </div>

          <motion.div
            id="capstone-spec-copy"
            className="flex flex-col justify-start gap-4 lg:gap-5"
            variants={staggerContainer(reduced)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {specs.map((s) => (
              <motion.div
                key={s.value}
                variants={staggerItem(reduced)}
                className={specCardClass}
              >
                <span className="text-2xl leading-none" aria-hidden>
                  {s.emoji}
                </span>
                <div className="min-w-0">
                  <p className={specTitleClass}>{s.value}</p>
                  <p className={specDescClass}>{s.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
