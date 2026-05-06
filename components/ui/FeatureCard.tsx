"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className = "",
}: FeatureCardProps) {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";

  const cardBase =
    "rounded-2xl border border-[var(--border)] p-6 transition-all duration-250";

  const cardTheme = isLight
    ? "bg-bg-elevated shadow-[var(--shadow-md)] hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)]"
    : "bg-bg-surface hover:-translate-y-1 hover:border-[rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_var(--glow-blue)]";

  const Component = reduced ? "article" : motion.article;

  if (reduced) {
    return (
      <article
        className={`${cardBase} ${cardTheme} ${className}`}
      >
        <div className="mb-4 text-2xl">{icon}</div>
        <h3 className="mb-2 font-display text-[1.1rem] font-semibold text-text-primary">
          {title}
        </h3>
        <p className="text-[0.9rem] leading-relaxed text-text-secondary">
          {description}
        </p>
      </article>
    );
  }

  return (
    <Component
      className={`${cardBase} ${cardTheme} ${className}`}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="mb-4 text-2xl leading-none [&>svg]:h-8 [&>svg]:w-8 [&>svg]:text-accent-blue">
        {icon}
      </div>
      <h3 className="mb-2 font-display text-[1.1rem] font-semibold text-text-primary">
        {title}
      </h3>
      <p className="text-[0.9rem] leading-relaxed text-text-secondary">
        {description}
      </p>
    </Component>
  );
}
