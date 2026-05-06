import type { ComponentType } from "react";
import type { SbBlokData } from "@storyblok/react/rsc";
import { BuildJourney } from "@/components/sections/BuildJourney";
import { CTASection } from "@/components/sections/CTASection";
import { DifferentiationSection } from "@/components/sections/DifferentiationSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LearningStack } from "@/components/sections/LearningStack";
import { OutcomesSection } from "@/components/sections/OutcomesSection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { StatsBar } from "@/components/sections/StatsBar";
import { ThreeDViewerSection } from "@/components/sections/ThreeDViewerSection";
import { Page } from "./Page";

function staticBlok<P extends object>(Component: ComponentType<P>) {
  const Wrapped: ComponentType<{ blok: SbBlokData }> = () => (
    <Component {...({} as P)} />
  );
  return Wrapped;
}

export const storyblokComponents = {
  page: Page,
  hero: staticBlok(HeroSection),
  stats_bar: staticBlok(StatsBar),
  differentiation: DifferentiationSection,
  how_it_works: staticBlok(HowItWorks),
  build_journey: staticBlok(BuildJourney),
  project_showcase: staticBlok(ProjectShowcase),
  three_d_viewer: staticBlok(ThreeDViewerSection),
  learning_stack: staticBlok(LearningStack),
  outcomes: staticBlok(OutcomesSection),
  cta: staticBlok(CTASection),
  faq: FAQSection,
};
