"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { storyblokEditable, type SbBlokData } from "@storyblok/react/rsc";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { EASE, scrollRevealProps } from "@/lib/motion";

type Filter = "All" | "Beginner" | "Intermediate" | "Advanced";
type Tier = Filter | "Mixed";

type ProjectBlok = SbBlokData & {
  number: string;
  level: string;
  tier: Tier | string;
  name: string;
  description: string;
  tags: string;
};

export type ProjectShowcaseBlok = SbBlokData & {
  headline?: string;
  subtext?: string;
  projects?: ProjectBlok[];
};

const fallbackProjects: ProjectBlok[] = [
  {
    _uid: "fb-1",
    component: "project_card",
    number: "01",
    level: "Beginner",
    tier: "Beginner",
    name: "Smart LED Matrix",
    description:
      "Build a programmable 8×8 display with custom scrolling animations and real-time clock integration.",
    tags: "Arduino, C++, Soldering, I2C",
  },
  {
    _uid: "fb-2",
    component: "project_card",
    number: "02",
    level: "Beginner",
    tier: "Beginner",
    name: "Environmental Monitor",
    description:
      "Multi-sensor station tracking air quality, temperature, humidity, and CO2 with a live web dashboard.",
    tags: "ESP32, MQTT, Chart.js, WiFi",
  },
  {
    _uid: "fb-3",
    component: "project_card",
    number: "03",
    level: "Beginner→Mid",
    tier: "Mixed",
    name: "IoT Home Controller",
    description:
      "Control lights, fans, and appliances from a custom-built mobile interface. Voice trigger optional.",
    tags: "ESP32, React Native, REST API, Relay",
  },
  {
    _uid: "fb-4",
    component: "project_card",
    number: "04",
    level: "Intermediate",
    tier: "Intermediate",
    name: "Custom RC Vehicle",
    description:
      "Design chassis in Fusion 360, manufacture it, build a custom PCB, write PID motor control from scratch.",
    tags: "PCB Design, Fusion 360, PID Control, CNC",
  },
  {
    _uid: "fb-5",
    component: "project_card",
    number: "05",
    level: "Intermediate",
    tier: "Intermediate",
    name: "Voice Assistant Device",
    description:
      "Offline voice recognition on embedded hardware. No cloud. Custom wake word. Custom commands.",
    tags: "Raspberry Pi, Python, DSP, Edge AI",
  },
  {
    _uid: "fb-6",
    component: "project_card",
    number: "06",
    level: "Intermediate",
    tier: "Intermediate",
    name: "Weather Station Pro",
    description:
      "Professional-grade station with solar power, data logging, and a self-hosted web dashboard.",
    tags: "ESP32, InfluxDB, Grafana, Solar",
  },
  {
    _uid: "fb-7",
    component: "project_card",
    number: "07",
    level: "Intermediate",
    tier: "Intermediate",
    name: "Line-Following Robot",
    description:
      "Autonomous navigation using sensor fusion, PID control, and a custom chassis.",
    tags: "Arduino, Sensor Fusion, PID, CAD",
  },
  {
    _uid: "fb-8",
    component: "project_card",
    number: "08",
    level: "Intermediate→Adv",
    tier: "Mixed",
    name: "Gesture Controller",
    description:
      "Control any device — computer, lights, media — using hand gestures captured by an IMU.",
    tags: "IMU, BLE, Python, Signal Processing",
  },
  {
    _uid: "fb-9",
    component: "project_card",
    number: "09",
    level: "Advanced",
    tier: "Advanced",
    name: "Obstacle Avoider",
    description:
      "Autonomous navigation with LIDAR, real-time mapping, and path planning.",
    tags: "LIDAR, ROS, Python, SLAM",
  },
  {
    _uid: "fb-10",
    component: "project_card",
    number: "10",
    level: "Advanced (Capstone)",
    tier: "Advanced",
    name: "AI Robotic Arm",
    description:
      "6-DOF arm with computer vision targeting. Picks and places objects identified by a camera.",
    tags: "FPGA, TensorFlow Lite, Servo, OpenCV, CAD",
  },
];

const tabs: Filter[] = ["All", "Beginner", "Intermediate", "Advanced"];

function matchesFilter(p: ProjectBlok, f: Filter): boolean {
  if (f === "All") return true;
  if (p.tier === f) return true;
  if (p.tier === "Mixed") return f === "Beginner" || f === "Intermediate";
  return false;
}

function splitTags(s: string) {
  return s
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export function ProjectShowcase({ blok }: { blok?: ProjectShowcaseBlok }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");

  const headline = blok?.headline ?? "10 projects. Real complexity. Real pride.";
  const subtext =
    blok?.subtext ??
    "Every cohort builds all 10. Beginner to advanced. The portfolio speaks for itself.";
  const projects = blok?.projects?.length ? blok.projects : fallbackProjects;
  const editable = blok ? storyblokEditable(blok) : {};

  const filtered = useMemo(
    () => projects.filter((p) => matchesFilter(p, filter)),
    [filter, projects],
  );

  return (
    <SectionWrapper id="projects" className="px-4 md:px-6" {...editable}>
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollRevealProps(reduced)}>
          <SectionHeader headline={headline} subtext={subtext} />
        </motion.div>

        <div
          role="tablist"
          aria-label="Filter projects by level"
          className="mb-10 flex flex-wrap gap-2"
        >
          {tabs.map((t) => {
            const active = filter === t;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(t)}
                className={`focus-ring min-h-[44px] rounded-full px-4 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? "bg-accent-blue text-white shadow-glow"
                    : "border border-[var(--border)] bg-transparent text-text-secondary hover:border-accent-blue/40 hover:text-text-primary"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p._uid}
                layout
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
                {...(blok ? storyblokEditable(p) : {})}
              >
                <ProjectCard
                  number={p.number}
                  level={p.level}
                  name={p.name}
                  description={p.description}
                  tags={splitTags(p.tags)}
                  layoutId={p._uid}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
