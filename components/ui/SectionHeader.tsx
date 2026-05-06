import type { ReactNode } from "react";

export interface SectionHeaderProps {
  eyebrow?: ReactNode;
  headline: string;
  subtext?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  headline,
  subtext,
  align = "left",
}: SectionHeaderProps) {
  const alignClass =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <header className={`mb-8 md:mb-10 ${alignClass}`}>
      {eyebrow ? (
        <div className="mb-3 font-mono text-xs uppercase tracking-widest text-text-muted">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-text-primary">
        {headline}
      </h2>
      {subtext ? (
        <p className="mt-3 max-w-2xl text-[clamp(0.9rem,1.5vw,1.1rem)] leading-relaxed text-text-secondary">
          {subtext}
        </p>
      ) : null}
    </header>
  );
}
