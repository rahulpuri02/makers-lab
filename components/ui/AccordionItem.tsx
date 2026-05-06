"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId } from "react";

export interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  const reduced = useReducedMotion();
  const panelId = useId();

  return (
    <div className="border-b border-[var(--border)] py-5">
      <button
        type="button"
        role="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        id={`${panelId}-trigger`}
        onClick={onToggle}
        className="focus-ring flex w-full min-h-[44px] items-center justify-between gap-4 rounded-lg text-left"
      >
        <span className="text-base font-medium text-text-primary/90">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
          className="shrink-0 text-text-muted"
          aria-hidden
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={`${panelId}-trigger`}
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={
              reduced
                ? { opacity: 1 }
                : { height: "auto", opacity: 1 }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: reduced ? 0.2 : 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-[0.9rem] leading-[1.7] text-text-secondary">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
