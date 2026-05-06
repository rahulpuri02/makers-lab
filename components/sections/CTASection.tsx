"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useApplyModal } from "@/components/providers/ApplyModalContext";
import { EASE } from "@/lib/motion";

const CALL_MAIL =
  "mailto:hello@makerlab.co?subject=15%20minute%20call%20request";

export function CTASection() {
  const reduced = useReducedMotion();
  const { openApplyModal } = useApplyModal();

  return (
    <section
      className="relative overflow-hidden bg-cta-gradient py-14 text-white md:py-20"
      aria-label="Apply for the next cohort"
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
          Applications Open
        </motion.div>

        <motion.h2
          className="mt-8 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 0.08, duration: 0.6, ease: EASE }}
        >
          The next cohort starts soon.
          <span className="mt-2 block text-white/90">Only 20 seats per batch.</span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 0.15, duration: 0.55, ease: EASE }}
        >
          Applications are reviewed individually. No prior experience required —
          only the drive to build.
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
            Apply Now — It&apos;s Free →
          </Button>
          <a
            href={CALL_MAIL}
            className="focus-ring inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/10 sm:w-auto"
          >
            Book a 15-min Call
          </a>
        </motion.div>

        <motion.p
          className="mt-8 font-mono text-xs text-white/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          ● 14 of 20 seats filled for April 2026 cohort
        </motion.p>
      </div>
    </section>
  );
}
