import type { HTMLAttributes } from "react";

export type BadgeVariant =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "pill"
  | "status";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  label: string;
  variant: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  beginner:
    "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
  intermediate:
    "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30",
  advanced:
    "bg-orange-600/15 text-orange-400 ring-1 ring-orange-500/35",
  pill:
    "border border-blue-500/30 bg-blue-500/10 text-blue-400",
  status:
    "border border-white/10 bg-white/5 text-text-secondary",
};

export function Badge({ label, variant, className = "", ...rest }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-medium ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {label}
    </span>
  );
}

export function levelToBadgeVariant(
  level: string
): BadgeVariant {
  const l = level.toLowerCase();
  if (l.includes("advanced") || l.includes("capstone") || l.endsWith("adv"))
    return "advanced";
  if (l.includes("intermediate") || l.includes("mid")) return "intermediate";
  return "beginner";
}
