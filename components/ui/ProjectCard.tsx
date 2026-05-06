"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge, levelToBadgeVariant } from "@/components/ui/Badge";

export type ProjectLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Beginner→Mid"
  | "Intermediate→Adv";

export interface ProjectCardProps {
  number: string;
  level: ProjectLevel | string;
  name: string;
  description: string;
  tags: string[];
  layoutId?: string;
}

export function ProjectCard({
  number,
  level,
  name,
  description,
  tags,
  layoutId,
}: ProjectCardProps) {
  const reduced = useReducedMotion();
  const levelVariant = levelToBadgeVariant(String(level));

  const Component = reduced ? "article" : motion.article;

  const inner = (
    <>
      <div className="mb-4 flex items-start justify-between gap-2">
        <span className="font-mono text-sm text-text-muted">{number}</span>
        <Badge label={String(level)} variant={levelVariant} />
      </div>
      <h3 className="font-display text-base font-semibold text-text-primary">
        {name}
      </h3>
      <p className="mt-2 line-clamp-2 text-[0.85rem] leading-snug text-text-secondary">
        {description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full bg-bg-surface px-2 py-0.5 font-mono text-[0.7rem] text-text-secondary ring-1 ring-[var(--border)]"
          >
            {t}
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-bg-base/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100"
      >
        <span className="font-mono text-sm font-medium text-accent-cyan">
          View Project →
        </span>
      </div>
    </>
  );

  if (reduced) {
    return (
      <article className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-bg-surface p-5 transition-shadow hover:shadow-glow">
        {inner}
      </article>
    );
  }

  return (
    <Component
      layout={layoutId ? true : false}
      layoutId={layoutId}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-bg-surface p-5 transition-[box-shadow,border-color] duration-200 hover:-translate-y-1.5 hover:border-[rgba(59,130,246,0.35)] hover:shadow-glow"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {inner}
    </Component>
  );
}
