"use client";

import { ApplyModalProvider } from "@/components/providers/ApplyModalContext";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ApplyModalProvider>{children}</ApplyModalProvider>
    </ThemeProvider>
  );
}
