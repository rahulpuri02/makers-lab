"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { scrollRevealProps, staggerContainer, staggerItem } from "@/lib/motion";

type TestimonialBlok = SbBlokData & {
  quote: string;
  name: string;
  role: string;
};

export type OutcomesBlok = SbBlokData & {
  headline?: string;
  subtext?: string;
  tangible_title?: string;
  tangible_items?: string;
  intangible_title?: string;
  intangible_items?: string;
  testimonials?: TestimonialBlok[];
};

const fallback = {
  headline: "What you leave with",
  subtext:
    "After 40 classes, you won't have a certificate. You'll have proof.",
  tangible_title: "What you take home",
  tangible_items: [
    "10 physical products you designed and built",
    "GitHub portfolio with all code, documented",
    "Engineering design folder (CAD + schematics + BOM)",
    "Video demo reel of all 10 projects",
    "Fabrication logbook with process photos",
    "Letter of completion + portfolio documentation kit",
  ].join("\n"),
  intangible_title: "What changes about you",
  intangible_items: [
    "Ability to go idea → working prototype in days",
    "Confidence to attempt any hardware project",
    "Understanding of the full product development cycle",
    "Vocabulary to speak with engineers and manufacturers",
    "Strong signal for engineering / CS college applications",
    "Foundation for a career in hardware, robotics, or product",
  ].join("\n"),
};

const fallbackTestimonials: TestimonialBlok[] = [
  {
    _uid: "fb-1",
    component: "testimonial",
    quote:
      "I applied to 6 engineering programs. Every interviewer asked about my robotic arm. I got into my first choice.",
    name: "Arjun K.",
    role: "Grade 12 · Admitted to [University Name]",
  },
  {
    _uid: "fb-2",
    component: "testimonial",
    quote:
      "My son came home week 3 with a working IoT system he built himself. I've never seen him more proud of something he made.",
    name: "Priya S.",
    role: "Parent",
  },
  {
    _uid: "fb-3",
    component: "testimonial",
    quote:
      "I had zero experience with electronics. By week 8, I was helping my classmates debug their PCBs.",
    name: "Student",
    role: "Age 15",
  },
];

function splitLines(s: string) {
  return s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export function OutcomesSection({ blok }: { blok?: OutcomesBlok }) {
  const reduced = useReducedMotion();

  const headline = blok?.headline ?? fallback.headline;
  const subtext = blok?.subtext ?? fallback.subtext;
  const tangibleTitle = blok?.tangible_title ?? fallback.tangible_title;
  const intangibleTitle = blok?.intangible_title ?? fallback.intangible_title;
  const tangible = splitLines(blok?.tangible_items ?? fallback.tangible_items);
  const intangible = splitLines(
    blok?.intangible_items ?? fallback.intangible_items,
  );
  const testimonials = blok?.testimonials?.length
    ? blok.testimonials
    : fallbackTestimonials;
  const editable = blok ? storyblokEditable(blok) : {};

  return (
    <SectionWrapper
      className="bg-bg-surface/50 px-4 md:px-6"
      id="outcomes"
      {...editable}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            variants={staggerContainer(reduced)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="font-display text-lg font-bold text-text-primary">
              {tangibleTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {tangible.map((line) => (
                <motion.li
                  key={line}
                  variants={staggerItem(reduced)}
                  className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                    aria-hidden
                  />
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={staggerContainer(reduced)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="font-display text-lg font-bold text-text-primary">
              {intangibleTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {intangible.map((line) => (
                <motion.li
                  key={line}
                  variants={staggerItem(reduced)}
                  className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                    aria-hidden
                  />
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={staggerContainer(reduced)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t._uid}
              variants={staggerItem(reduced)}
              {...(blok ? storyblokEditable(t) : {})}
            >
              <TestimonialCard quote={t.quote} name={t.name} role={t.role} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
