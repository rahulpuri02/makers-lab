"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useApplyModal } from "@/components/providers/ApplyModalContext";
import { useTheme } from "@/components/providers/ThemeProvider";
import { EASE } from "@/lib/motion";

const links = [
  { href: "#program", label: "Program" },
  { href: "#projects", label: "Projects" },
  { href: "#how", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export function NavBar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const { openApplyModal } = useApplyModal();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
  });

  const navSurface = scrolled
    ? "border-b border-[var(--border)] bg-bg-surface/90 backdrop-blur-md"
    : "border-b border-transparent bg-transparent";

  const linkMotion = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: -8 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.04 * i, duration: 0.35, ease: EASE },
        };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${navSurface}`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 md:py-4"
        aria-label="Primary"
      >
        <Link
          href="#top"
          className="focus-ring flex min-h-[48px] items-center gap-2 rounded-lg"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
            className="text-accent-cyan"
          >
            <circle cx="5" cy="5" r="2.5" fill="currentColor" />
            <path
              d="M8 5h11M5 8v11M8 19h6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="19" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-text-primary">
            Maker Lab
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="focus-ring text-sm font-medium text-text-secondary transition hover:text-text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-bg-elevated text-text-secondary hover:text-text-primary"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <Button
            variant="primary"
            className="!min-h-0 !px-4 !py-2 !text-xs"
            onClick={openApplyModal}
          >
            Apply Now
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-bg-elevated"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-text-primary" />
            ) : (
              <Moon className="h-4 w-4 text-text-primary" />
            )}
          </button>
          <button
            type="button"
            className="focus-ring flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border)] bg-bg-elevated"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <X className="h-6 w-6 text-text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-text-primary" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.35, ease: EASE }}
            className="overflow-hidden border-b border-[var(--border)] bg-bg-surface/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l, i) => (
                <motion.div key={l.href} {...linkMotion(i)}>
                  <Link
                    href={l.href}
                    className="focus-ring block rounded-lg px-3 py-3 text-base font-medium text-text-primary"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div {...linkMotion(links.length)} className="pt-2">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    setOpen(false);
                    openApplyModal();
                  }}
                >
                  Apply Now
                </Button>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
