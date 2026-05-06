"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "ghost" | "white";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

const baseClass =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors focus-ring disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] text-white shadow-lg shadow-blue-500/20 hover:brightness-110",
  ghost:
    "border border-[var(--border)] bg-transparent text-text-secondary hover:border-accent-blue/35 hover:text-text-primary",
  white:
    "bg-white font-bold text-[#1e3a8a] shadow-lg hover:shadow-xl dark:text-[#1e3a8a]",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  type = "button",
  disabled,
  onClick,
  ...rest
}: ButtonProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <button
        type={type}
        className={`${baseClass} ${variants[variant]} ${className}`}
        disabled={disabled}
        onClick={onClick}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <motion.button
      type={type}
      className={`${baseClass} ${variants[variant]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
