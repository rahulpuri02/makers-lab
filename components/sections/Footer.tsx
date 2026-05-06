"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="#top"
              className="focus-ring inline-flex items-center gap-2 rounded-lg"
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
              <span className="font-display text-lg font-bold text-text-primary">
                Maker Lab
              </span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-text-secondary">
              Build things. Real things.
            </p>
            <p className="mt-3 text-sm text-text-muted">
              <a
                href="mailto:hello@makerlab.co"
                className="text-accent-blue underline-offset-2 hover:underline"
              >
                hello@makerlab.co
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { Icon: Github, href: "https://github.com", label: "GitHub" },
              { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              {
                Icon: Instagram,
                href: "https://instagram.com",
                label: "Instagram",
              },
              {
                Icon: Linkedin,
                href: "https://linkedin.com",
                label: "LinkedIn",
              },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-text-secondary opacity-70 transition hover:opacity-100"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-8 text-sm text-text-muted md:flex-row md:items-center">
          <p>© 2026 Maker Lab. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="#" className="focus-ring hover:text-text-primary">
              Privacy Policy
            </Link>
            <Link href="#" className="focus-ring hover:text-text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
