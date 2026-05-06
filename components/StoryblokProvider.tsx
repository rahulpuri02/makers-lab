"use client";

import type { ReactNode } from "react";
import "@/lib/storyblok";

export function StoryblokProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
