"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useApplyModal } from "@/components/providers/ApplyModalContext";
import { useTheme } from "@/components/providers/ThemeProvider";
import { EASE } from "@/lib/motion";
import { SkeletonLoader } from "@/components/three/SkeletonLoader";

const HeroObject = dynamic(() => import("@/components/three/HeroObject"), {
  ssr: false,
  loading: () => (
    <SkeletonLoader className="h-[min(360px,50dvh)] w-full min-h-[240px] sm:h-[min(520px,64dvh)] sm:min-h-[420px]" />
  ),
});

export function HeroSection() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const { openApplyModal } = useApplyModal();
  const isLight = theme === "light";

  const fade = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.35 } }
      : {
          initial: { opacity: 0, y: delay === 0 ? 20 : delay === 0.1 ? 30 : 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.65, ease: EASE },
        };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(100dvh,920px)] items-center overflow-hidden pt-20 pb-12 md:min-h-0 md:py-24 lg:min-h-screen lg:py-0"
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 ${
          isLight ? "hero-lines-light bg-bg-base" : "hero-grid-dark bg-bg-base"
        }`}
        aria-hidden
      />
      {!isLight ? (
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-hero-radial noise-overlay"
          aria-hidden
        />
      ) : (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-accent-blue/10 to-transparent noise-overlay"
          aria-hidden
        />
      )}

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 md:gap-10 md:px-6 lg:grid-cols-[55%_45%] lg:gap-8">
        <div>
          <motion.div {...fade(0)}>
            <Badge
              label="Now Enrolling · April 2026 Cohort"
              variant="pill"
              className="mb-4"
            />
          </motion.div>

          <motion.h1
            className="font-display font-bold tracking-tight text-text-primary"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)", lineHeight: 1.05 }}
            {...fade(0.1)}
          >
            <span className="block">Ship real products.</span>
            <span className="block text-gradient-hero">Not just assignments.</span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-[480px] text-[1.05rem] leading-[1.65] text-text-secondary md:text-[1.1rem] md:leading-[1.7]"
            {...fade(0.25)}
          >
            Maker Lab is a 40-class hands-on engineering program where students
            design, build, and present 10 real working products — from smart
            sensors to AI-powered robotic arms.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            {...fade(0.4)}
          >
            <Button variant="primary" onClick={openApplyModal}>
              Apply for Next Cohort →
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See Student Projects
            </Button>
          </motion.div>

          <motion.p
            className="mt-6 font-mono text-[0.8rem] text-text-muted md:mt-7 md:text-[0.85rem]"
            {...fade(0.55)}
          >
            ★★★★★ Trusted by 200+ students · 94% completion rate · 10 shipped
            projects guaranteed
          </motion.p>
        </div>

        <motion.div className="relative w-full" {...fade(0.7)}>
          <Suspense
            fallback={
              <SkeletonLoader className="h-[min(360px,50dvh)] w-full min-h-[240px] sm:h-[min(520px,64dvh)] sm:min-h-[420px]" />
            }
          >
            <HeroObject />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
