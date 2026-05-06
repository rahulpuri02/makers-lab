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

export const storyblokComponents = {
  page: Page,
  hero: HeroSection,
  stats_bar: StatsBar,
  differentiation: DifferentiationSection,
  how_it_works: HowItWorks,
  build_journey: BuildJourney,
  project_showcase: ProjectShowcase,
  three_d_viewer: ThreeDViewerSection,
  learning_stack: LearningStack,
  outcomes: OutcomesSection,
  cta: CTASection,
  faq: FAQSection,
};
