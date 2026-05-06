"use client";

import { motion, useReducedMotion } from "framer-motion";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FeatureCard } from "@/components/ui/FeatureCard";
import {
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";

type FeatureBlok = SbBlokData & {
  icon: string;
  title: string;
  description: string;
};

export type DifferentiationBlok = SbBlokData & {
  headline?: string;
  subtext?: string;
  items?: FeatureBlok[];
};

const fallbackItems: FeatureBlok[] = [
  {
    _uid: "fb-1",
    component: "feature_card",
    icon: "🔧",
    title: "Real Tools, Not Simulations",
    description:
      "You'll work with industry-grade oscilloscopes, CNC machines, and 3D printers — the same equipment used in real engineering labs.",
  },
  {
    _uid: "fb-2",
    component: "feature_card",
    icon: "📐",
    title: "Full-Stack Hardware",
    description:
      "From schematic to firmware to physical enclosure. You design, code, fabricate, and assemble every component end-to-end.",
  },
  {
    _uid: "fb-3",
    component: "feature_card",
    icon: "🤖",
    title: "AI on Real Hardware",
    description:
      "Your capstone project runs TensorFlow Lite on custom hardware. Not a Jupyter notebook — an actual working robotic arm.",
  },
  {
    _uid: "fb-4",
    component: "feature_card",
    icon: "📦",
    title: "You Own What You Build",
    description:
      "Every product you make is yours to keep. You walk out with a physical portfolio, not a PDF certificate.",
  },
];

export function DifferentiationSection({
  blok,
}: {
  blok?: DifferentiationBlok;
}) {
  const reduced = useReducedMotion();

  const headline = blok?.headline ?? "This isn't another coding course.";
  const subtext =
    blok?.subtext ??
    "Most programs teach concepts. We measure success by what you ship.";
  const items = blok?.items?.length ? blok.items : fallbackItems;
  const editable = blok ? storyblokEditable(blok) : {};

  return (
    <SectionWrapper id="program" className="px-4 md:px-6" {...editable}>
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={staggerContainer(reduced)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {items.map((item) => (
            <motion.div
              key={item._uid}
              variants={staggerItem(reduced)}
              {...(blok ? storyblokEditable(item) : {})}
            >
              <FeatureCard
                icon={<span aria-hidden>{item.icon}</span>}
                title={item.title}
                description={item.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
