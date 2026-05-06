"use client";

import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/Button";

type ApplyModalContextValue = {
  openApplyModal: () => void;
  closeApplyModal: () => void;
};

const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

export function useApplyModal() {
  const ctx = useContext(ApplyModalContext);
  if (!ctx) {
    throw new Error("useApplyModal must be used within ApplyModalProvider");
  }
  return ctx;
}

function ApplyModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:items-center sm:p-4 sm:pb-4 md:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="apply-modal-panel relative z-[1] max-h-[min(88dvh,calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1rem))] w-[min(100%,22.5rem)] origin-bottom scale-[0.92] overflow-y-auto rounded-xl border border-[var(--border)] p-4 shadow-[var(--shadow-md)] sm:max-h-[90dvh] sm:w-full sm:max-w-md sm:origin-center sm:scale-100 sm:rounded-2xl sm:p-5 md:max-w-lg md:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id={titleId}
            className="font-display text-lg font-bold leading-snug text-text-primary sm:text-xl"
          >
            Apply to Maker Lab
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring -mr-1 -mt-1 shrink-0 rounded-lg p-1.5 text-text-muted hover:text-text-primary sm:p-2"
            aria-label="Close"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
        <p className="mt-1.5 text-xs text-text-secondary sm:mt-2 sm:text-sm">
          Tell us who you are and we&apos;ll follow up with next steps. No payment
          required to apply.
        </p>

        {sent ? (
          <p className="mt-4 rounded-lg border border-[var(--border)] bg-bg-surface px-3 py-2.5 text-xs text-text-secondary sm:mt-6 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm">
            Thanks — we received your details. We&apos;ll email you within a few
            days. (Wire this form to your backend or a form service when ready.)
          </p>
        ) : (
          <form
            className="mt-4 space-y-3 sm:mt-6 sm:space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label
                htmlFor="apply-name"
                className="mb-1 block text-xs font-medium text-text-secondary"
              >
                Full name
              </label>
              <input
                id="apply-name"
                name="name"
                required
                autoComplete="name"
                className="focus-ring w-full rounded-lg border border-[var(--border)] bg-bg-base px-2.5 py-2 text-sm text-text-primary sm:rounded-xl sm:px-3 sm:py-2.5"
              />
            </div>
            <div>
              <label
                htmlFor="apply-email"
                className="mb-1 block text-xs font-medium text-text-secondary"
              >
                Email
              </label>
              <input
                id="apply-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="focus-ring w-full rounded-lg border border-[var(--border)] bg-bg-base px-2.5 py-2 text-sm text-text-primary sm:rounded-xl sm:px-3 sm:py-2.5"
              />
            </div>
            <div>
              <label
                htmlFor="apply-phone"
                className="mb-1 block text-xs font-medium text-text-secondary"
              >
                Phone (optional)
              </label>
              <input
                id="apply-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className="focus-ring w-full rounded-lg border border-[var(--border)] bg-bg-base px-2.5 py-2 text-sm text-text-primary sm:rounded-xl sm:px-3 sm:py-2.5"
              />
            </div>
            <div>
              <label
                htmlFor="apply-note"
                className="mb-1 block text-xs font-medium text-text-secondary"
              >
                Student grade / anything we should know
              </label>
              <textarea
                id="apply-note"
                name="note"
                rows={3}
                className="focus-ring w-full resize-y rounded-lg border border-[var(--border)] bg-bg-base px-2.5 py-2 text-sm text-text-primary sm:rounded-xl sm:px-3 sm:py-2.5"
              />
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                Submit application
              </Button>
              <a
                href="/downloads/maker-lab-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring text-center text-sm font-medium text-accent-blue hover:underline sm:text-left"
              >
                Download program brochure (PDF) →
              </a>
            </div>
          </form>
        )}

        <p className="mt-3 border-t border-[var(--border)] pt-3 text-[0.7rem] text-text-muted sm:mt-4 sm:pt-4 sm:text-xs">
          Prefer email?{" "}
          <a
            href="mailto:hello@makerlab.co?subject=Maker%20Lab%20application"
            className="text-accent-blue underline-offset-2 hover:underline"
          >
            hello@makerlab.co
          </a>
        </p>
      </div>
    </div>
  );
}

export function ApplyModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const openApplyModal = useCallback(() => setOpen(true), []);
  const closeApplyModal = useCallback(() => setOpen(false), []);

  return (
    <ApplyModalContext.Provider value={{ openApplyModal, closeApplyModal }}>
      {children}
      {open ? <ApplyModal onClose={closeApplyModal} /> : null}
    </ApplyModalContext.Provider>
  );
}
