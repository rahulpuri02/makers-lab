export interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-bg-elevated p-6 md:p-8">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl leading-none text-text-muted/10"
      >
        “
      </span>
      <div className="relative z-[1] flex flex-col gap-4">
        <p className="text-[0.95rem] leading-relaxed text-text-secondary">
          {quote}
        </p>
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/35 to-accent-cyan/25 font-mono text-xs font-medium text-text-primary ring-2 ring-[var(--border)]"
            aria-hidden
          >
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">{name}</p>
            <p className="font-mono text-xs text-text-muted">{role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
