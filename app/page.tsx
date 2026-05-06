import { draftMode } from "next/headers";
import { StoryblokStory } from "@storyblok/react/rsc";
import { BuildJourney } from "@/components/sections/BuildJourney";
import { CTASection } from "@/components/sections/CTASection";
import { DifferentiationSection } from "@/components/sections/DifferentiationSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LearningStack } from "@/components/sections/LearningStack";
import { NavBar } from "@/components/sections/NavBar";
import { OutcomesSection } from "@/components/sections/OutcomesSection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { StatsBar } from "@/components/sections/StatsBar";
import { ThreeDViewerSection } from "@/components/sections/ThreeDViewerSection";
import { fetchStory } from "@/lib/storyblok";

export default async function Home() {
  const { isEnabled } = draftMode();
  const story = await fetchStory("home", isEnabled ? "draft" : "published");

  if (!story) {
    return <FallbackHome />;
  }

  return (
    <>
      <NavBar />
      <StoryblokStory story={story} />
      <Footer />
    </>
  );
}

function FallbackHome() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <StatsBar />
        <DifferentiationSection />
        <HowItWorks />
        <BuildJourney />
        <ProjectShowcase />
        <ThreeDViewerSection />
        <LearningStack />
        <OutcomesSection />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
