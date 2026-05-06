"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useTheme } from "@/components/providers/ThemeProvider";
import { scrollRevealProps, staggerContainer, staggerItem } from "@/lib/motion";

function ChipIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect
        x="4"
        y="8"
        width="24"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M8 8V6M12 8V6M16 8V6M20 8V6M24 8V6M8 24V26M12 24V26M16 24V26M20 24V26M24 24V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 12H2M4 16H2M4 20H2M30 12H28M30 16H28M30 20H28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CompassIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 10L19 19L10 16L16 10Z" fill="currentColor" />
    </svg>
  );
}

function ToolsIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M6 24L14 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 8L24 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="4" y="22" width="8" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const columns = [
  {
    title: "ELECTRONICS",
    accent: "border-t-accent-blue",
    Icon: ChipIcon,
    items: [
      "Schematic reading & design",
      "PCB layout (KiCad)",
      "Microcontroller programming (C/C++, MicroPython)",
      "Sensor integration & calibration",
      "Power system design",
      "Signal processing basics",
      "Debugging with oscilloscope",
    ],
  },
  {
    title: "ENGINEERING DESIGN",
    accent: "border-t-accent-cyan",
    Icon: CompassIcon,
    items: [
      "3D parametric modeling (Fusion 360)",
      "Engineering drawings & GD&T basics",
      "Tolerance stack-up analysis",
      "FEA stress simulation",
      "Design for manufacturability",
      "Bill of materials management",
      "Product documentation",
    ],
  },
  {
    title: "FABRICATION",
    accent: "border-t-accent-purple",
    Icon: ToolsIcon,
    items: [
      "FDM 3D printing (slicer settings, supports, tolerances)",
      "CNC milling basics",
      "Laser cutting & vector preparation",
      "Hand tools & bench skills",
      "Surface finishing techniques",
      "Quality inspection",
      "Assembly & integration",
    ],
  },
];

export function LearningStack() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <SectionWrapper
      id="stack"
      className={`px-4 md:px-6 ${isLight ? "bg-bg-base" : ""}`}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader
            headline="Three disciplines. One program."
            subtext="Most courses teach one. We teach all three because real products need all three."
          />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={staggerContainer(reduced)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {columns.map((col) => (
            <motion.article
              key={col.title}
              variants={staggerItem(reduced)}
              className={`group rounded-2xl border border-[var(--border)] bg-bg-surface p-6 transition duration-300 border-t-[3px] ${col.accent} hover:-translate-y-1 ${
                isLight
                  ? "shadow-[var(--shadow-md)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)]"
                  : "hover:shadow-glow"
              }`}
            >
              <col.Icon className="mb-4 h-9 w-9 text-accent-blue" />
              <h3 className="font-display text-lg font-bold tracking-wide text-text-primary">
                {col.title}
              </h3>
              <p className="mt-4 text-sm font-semibold text-text-secondary">
                You&apos;ll learn:
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
