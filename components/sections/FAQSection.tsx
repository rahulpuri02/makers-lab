"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { scrollRevealProps } from "@/lib/motion";

type FAQItemBlok = SbBlokData & {
  question: string;
  answer: string;
};

export type FAQBlok = SbBlokData & {
  headline?: string;
  items?: FAQItemBlok[];
};

const fallbackItems: FAQItemBlok[] = [
  {
    _uid: "fb-1",
    component: "faq_item",
    question: "Do I need any prior experience?",
    answer:
      "None. The curriculum starts from absolute zero. Week 1 assumes you've never held a soldering iron or opened a CAD program. We've had complete beginners become the most advanced students by week 20.",
  },
  {
    _uid: "fb-2",
    component: "faq_item",
    question: "What age is this program for?",
    answer:
      "Primarily Grade 9–12 (ages 14–18). Exceptional younger students have joined with parent approval and instructor assessment. There's no upper age limit for adults.",
  },
  {
    _uid: "fb-3",
    component: "faq_item",
    question: "How long is the full program?",
    answer:
      "40 classes total. Most cohorts run 3–4 classes per week over 10–12 weeks. Intensive formats (daily classes) are available for summer cohorts.",
  },
  {
    _uid: "fb-4",
    component: "faq_item",
    question: "What equipment do I need to bring?",
    answer:
      "Nothing. All components, tools, and machines are provided. You keep every product you build at the end.",
  },
  {
    _uid: "fb-5",
    component: "faq_item",
    question: "Is this online or in-person?",
    answer:
      "Currently in-person only to ensure you get hands-on time with real equipment. A hybrid pilot program launches next year.",
  },
  {
    _uid: "fb-6",
    component: "faq_item",
    question: "How is this different from a school engineering class?",
    answer:
      "School classes grade you on process and reports. We grade on one thing: does your product work? If it doesn't function by demo day, it's not done. That standard changes how you think.",
  },
  {
    _uid: "fb-7",
    component: "faq_item",
    question: "What if I fall behind the cohort?",
    answer:
      "Every student gets a weekly mentor check-in. We adapt the pacing individually. We've never had a dropout due to difficulty — only scheduling conflicts.",
  },
  {
    _uid: "fb-8",
    component: "faq_item",
    question: "Can I use Maker Lab for my college application?",
    answer:
      "Yes. We provide a portfolio documentation kit, project write-ups, and a letter of completion. Several alumni have used Maker Lab projects as the centerpiece of successful Ivy-track applications.",
  },
];

export function FAQSection({ blok }: { blok?: FAQBlok }) {
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const headline = blok?.headline ?? "Common questions";
  const items = blok?.items?.length ? blok.items : fallbackItems;
  const editable = blok ? storyblokEditable(blok) : {};

  return (
    <SectionWrapper id="faq" className="px-4 md:px-6" {...editable}>
      <div className="mx-auto max-w-[720px]">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader align="center" headline={headline} />
        </motion.div>
        <div className="mt-6">
          {items.map((item, i) => (
            <div key={item._uid} {...(blok ? storyblokEditable(item) : {})}>
              <AccordionItem
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onToggle={() =>
                  setOpenIndex((prev) => (prev === i ? null : i))
                }
              />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
