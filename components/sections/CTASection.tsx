"use client";

import { motion, useReducedMotion } from "framer-motion";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { Button } from "@/components/ui/Button";
import { useApplyModal } from "@/components/providers/ApplyModalContext";
import { EASE } from "@/lib/motion";

export type CTABlok = SbBlokData & {
  badge_label?: string;
  headline_line_1?: string;
  headline_line_2?: string;
  description?: string;
  primary_cta_label?: string;
  secondary_cta_label?: string;
  secondary_cta_url?: string;
  footnote?: string;
};

const fallback = {
  badge_label: "Applications Open",
  headline_line_1: "The next cohort starts soon.",
  headline_line_2: "Only 20 seats per batch.",
  description:
    "Applications are reviewed individually. No prior experience required — only the drive to build.",
  primary_cta_label: "Apply Now — It's Free →",
  secondary_cta_label: "Book a 15-min Call",
  secondary_cta_url:
    "mailto:hello@makerlab.co?subject=15%20minute%20call%20request",
  footnote: "● 14 of 20 seats filled for April 2026 cohort",
};

export function CTASection({ blok }: { blok?: CTABlok }) {
  const reduced = useReducedMotion();
  const { openApplyModal } = useApplyModal();

  const data = {
    badge_label: blok?.badge_label ?? fallback.badge_label,
    headline_line_1: blok?.headline_line_1 ?? fallback.headline_line_1,
    headline_line_2: blok?.headline_line_2 ?? fallback.headline_line_2,
    description: blok?.description ?? fallback.description,
    primary_cta_label: blok?.primary_cta_label ?? fallback.primary_cta_label,
    secondary_cta_label:
      blok?.secondary_cta_label ?? fallback.secondary_cta_label,
    secondary_cta_url: blok?.secondary_cta_url ?? fallback.secondary_cta_url,
    footnote: blok?.footnote ?? fallback.footnote,
  };
  const editable = blok ? storyblokEditable(blok) : {};

  return (
    <section
      className="relative overflow-hidden bg-cta-gradient py-14 text-white md:py-20"
      aria-label="Apply for the next cohort"
      {...editable}
    >
      <div className="pointer-events-none absolute inset-0 noise-overlay noise-overlay-strong before:!opacity-[0.04]" />
      <div className="relative z-[1] mx-auto max-w-3xl px-4 text-center md:px-6">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs text-white/90"
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot"
            aria-hidden
          />
          {data.badge_label}
        </motion.div>

        <motion.h2
          className="mt-8 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 0.08, duration: 0.6, ease: EASE }}
        >
          {data.headline_line_1}
          <span className="mt-2 block text-white/90">
            {data.headline_line_2}
          </span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 0.15, duration: 0.55, ease: EASE }}
        >
          {data.description}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 0.22, duration: 0.55, ease: EASE }}
        >
          <Button
            variant="white"
            className="w-full sm:w-auto"
            onClick={openApplyModal}
          >
            {data.primary_cta_label}
          </Button>
          <a
            href={data.secondary_cta_url}
            className="focus-ring inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/10 sm:w-auto"
          >
            {data.secondary_cta_label}
          </a>
        </motion.div>

        <motion.p
          className="mt-8 font-mono text-xs text-white/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          {data.footnote}
        </motion.p>
      </div>
    </section>
  );
}
