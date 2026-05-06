#!/usr/bin/env node
import { readFileSync } from "node:fs";

function loadEnvFile(path) {
  try {
    const content = readFileSync(path, "utf8");
    for (const line of content.split("\n")) {
      const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/i);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
      }
    }
  } catch {}
}
loadEnvFile(".env.local");
loadEnvFile(".env");

const OAUTH = process.env.STORYBLOK_OAUTH_TOKEN;
const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const REGION = process.env.NEXT_PUBLIC_STORYBLOK_REGION ?? "eu";

if (!OAUTH) {
  console.error(
    "Missing STORYBLOK_OAUTH_TOKEN.\n" +
      "Get it from Storyblok → top-right avatar → Account Settings → Personal access tokens → Generate new token.",
  );
  process.exit(1);
}
if (!SPACE_ID) {
  console.error(
    "Missing STORYBLOK_SPACE_ID.\n" +
      "Find it in Storyblok → your space → Settings → space ID is shown in the sidebar.",
  );
  process.exit(1);
}

const MAPI_HOST =
  REGION === "us"
    ? "mapi-us.storyblok.com"
    : REGION === "ap"
      ? "mapi-ap.storyblok.com"
      : REGION === "ca"
        ? "mapi-ca.storyblok.com"
        : "mapi.storyblok.com";
const BASE = `https://${MAPI_HOST}/v1/spaces/${SPACE_ID}`;

async function api(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      Authorization: OAUTH,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${method} ${path} → ${res.status}: ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

const components = [
  {
    name: "page",
    display_name: "Page",
    is_root: true,
    is_nestable: false,
    schema: {
      body: { type: "bloks", pos: 0 },
    },
  },

  // ─── Hero ─────────────────────────────────────────────────────────
  {
    name: "hero",
    display_name: "Hero",
    is_nestable: true,
    schema: {
      badge: { type: "text", pos: 0 },
      headline_line_1: { type: "text", pos: 1 },
      headline_line_2: { type: "text", pos: 2 },
      description: { type: "textarea", pos: 3 },
      primary_cta_label: { type: "text", pos: 4 },
      secondary_cta_label: { type: "text", pos: 5 },
      footnote: { type: "text", pos: 6 },
    },
  },

  // ─── StatsBar + child ─────────────────────────────────────────────
  {
    name: "stats_bar",
    display_name: "Stats Bar",
    is_nestable: true,
    schema: {
      items: {
        type: "bloks",
        pos: 0,
        restrict_components: true,
        component_whitelist: ["stat_item"],
      },
    },
  },
  {
    name: "stat_item",
    display_name: "Stat Item",
    is_nestable: true,
    schema: {
      value: { type: "number", pos: 0 },
      label: { type: "text", pos: 1 },
      sublabel: { type: "text", pos: 2 },
    },
  },

  // ─── Differentiation + child ──────────────────────────────────────
  {
    name: "differentiation",
    display_name: "Differentiation Section",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      items: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["feature_card"],
      },
    },
  },
  {
    name: "feature_card",
    display_name: "Feature Card",
    is_nestable: true,
    schema: {
      icon: {
        type: "text",
        pos: 0,
        description: "Emoji or short string (e.g. 🔧)",
      },
      title: { type: "text", pos: 1 },
      description: { type: "textarea", pos: 2 },
    },
  },

  // ─── HowItWorks + child ───────────────────────────────────────────
  {
    name: "how_it_works",
    display_name: "How It Works",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      phases: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["phase_card"],
      },
    },
  },
  {
    name: "phase_card",
    display_name: "Phase Card",
    is_nestable: true,
    schema: {
      n: { type: "text", pos: 0, description: "Sequence label, e.g. 01" },
      duration: { type: "text", pos: 1 },
      title: { type: "text", pos: 2 },
      icon: {
        type: "option",
        pos: 3,
        options: [
          { name: "BookOpen", value: "BookOpen" },
          { name: "Play", value: "Play" },
          { name: "Wrench", value: "Wrench" },
          { name: "Bug", value: "Bug" },
        ],
        default_value: "BookOpen",
      },
      body: { type: "textarea", pos: 4 },
    },
  },

  // ─── BuildJourney + child ─────────────────────────────────────────
  {
    name: "build_journey",
    display_name: "Build Journey",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      stages: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["journey_stage"],
      },
    },
  },
  {
    name: "journey_stage",
    display_name: "Journey Stage",
    is_nestable: true,
    schema: {
      key: { type: "text", pos: 0, description: "Internal key, lowercase" },
      name: { type: "text", pos: 1 },
      week: { type: "text", pos: 2 },
      copy: { type: "textarea", pos: 3 },
      visual: {
        type: "option",
        pos: 4,
        options: [
          { name: "Sketch", value: "sketch" },
          { name: "CAD", value: "cad" },
          { name: "Schematic", value: "schematic" },
          { name: "Fabrication", value: "fab" },
          { name: "Ship", value: "ship" },
        ],
        default_value: "sketch",
      },
    },
  },

  // ─── ProjectShowcase + child ──────────────────────────────────────
  {
    name: "project_showcase",
    display_name: "Project Showcase",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      projects: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["project_card"],
      },
    },
  },
  {
    name: "project_card",
    display_name: "Project Card",
    is_nestable: true,
    schema: {
      number: { type: "text", pos: 0 },
      level: { type: "text", pos: 1 },
      tier: {
        type: "option",
        pos: 2,
        options: [
          { name: "Beginner", value: "Beginner" },
          { name: "Intermediate", value: "Intermediate" },
          { name: "Advanced", value: "Advanced" },
          { name: "Mixed", value: "Mixed" },
        ],
        default_value: "Beginner",
      },
      name: { type: "text", pos: 3 },
      description: { type: "textarea", pos: 4 },
      tags: {
        type: "textarea",
        pos: 5,
        description: "Comma-separated, e.g. Arduino, C++, Soldering",
      },
    },
  },

  // ─── 3D Viewer + child ────────────────────────────────────────────
  {
    name: "three_d_viewer",
    display_name: "3D Viewer",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      specs: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["capstone_spec"],
      },
    },
  },
  {
    name: "capstone_spec",
    display_name: "Capstone Spec",
    is_nestable: true,
    schema: {
      emoji: { type: "text", pos: 0 },
      value: { type: "text", pos: 1 },
      description: { type: "textarea", pos: 2 },
    },
  },

  // ─── LearningStack + child ────────────────────────────────────────
  {
    name: "learning_stack",
    display_name: "Learning Stack",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      columns: {
        type: "bloks",
        pos: 2,
        restrict_components: true,
        component_whitelist: ["learning_column"],
      },
    },
  },
  {
    name: "learning_column",
    display_name: "Learning Column",
    is_nestable: true,
    schema: {
      title: { type: "text", pos: 0 },
      accent: {
        type: "option",
        pos: 1,
        options: [
          { name: "Blue", value: "blue" },
          { name: "Cyan", value: "cyan" },
          { name: "Purple", value: "purple" },
        ],
        default_value: "blue",
      },
      icon: {
        type: "option",
        pos: 2,
        options: [
          { name: "Chip (Electronics)", value: "Chip" },
          { name: "Compass (Design)", value: "Compass" },
          { name: "Tools (Fabrication)", value: "Tools" },
        ],
        default_value: "Chip",
      },
      items: {
        type: "textarea",
        pos: 3,
        description: "One item per line",
      },
    },
  },

  // ─── Outcomes + child ─────────────────────────────────────────────
  {
    name: "outcomes",
    display_name: "Outcomes Section",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      subtext: { type: "textarea", pos: 1 },
      tangible_title: { type: "text", pos: 2 },
      tangible_items: {
        type: "textarea",
        pos: 3,
        description: "One item per line",
      },
      intangible_title: { type: "text", pos: 4 },
      intangible_items: {
        type: "textarea",
        pos: 5,
        description: "One item per line",
      },
      testimonials: {
        type: "bloks",
        pos: 6,
        restrict_components: true,
        component_whitelist: ["testimonial"],
      },
    },
  },
  {
    name: "testimonial",
    display_name: "Testimonial",
    is_nestable: true,
    schema: {
      quote: { type: "textarea", pos: 0 },
      name: { type: "text", pos: 1 },
      role: { type: "text", pos: 2 },
    },
  },

  // ─── CTA ──────────────────────────────────────────────────────────
  {
    name: "cta",
    display_name: "CTA Section",
    is_nestable: true,
    schema: {
      badge_label: { type: "text", pos: 0 },
      headline_line_1: { type: "text", pos: 1 },
      headline_line_2: { type: "text", pos: 2 },
      description: { type: "textarea", pos: 3 },
      primary_cta_label: { type: "text", pos: 4 },
      secondary_cta_label: { type: "text", pos: 5 },
      secondary_cta_url: { type: "text", pos: 6 },
      footnote: { type: "text", pos: 7 },
    },
  },

  // ─── FAQ + child ──────────────────────────────────────────────────
  {
    name: "faq",
    display_name: "FAQ Section",
    is_nestable: true,
    schema: {
      headline: { type: "text", pos: 0 },
      items: {
        type: "bloks",
        pos: 1,
        restrict_components: true,
        component_whitelist: ["faq_item"],
      },
    },
  },
  {
    name: "faq_item",
    display_name: "FAQ Item",
    is_nestable: true,
    schema: {
      question: { type: "text", pos: 0 },
      answer: { type: "textarea", pos: 1 },
    },
  },
];

async function upsertComponents() {
  const { components: existing } = await api("GET", "/components");
  const byName = new Map(existing.map((c) => [c.name, c]));
  for (const c of components) {
    const found = byName.get(c.name);
    if (found) {
      await api("PUT", `/components/${found.id}`, {
        component: { ...found, ...c },
      });
      console.log(`  ↻ updated component "${c.name}"`);
    } else {
      await api("POST", "/components", { component: c });
      console.log(`  + created component "${c.name}"`);
    }
  }
}

const homeContent = {
  component: "page",
  body: [
    {
      component: "hero",
      badge: "Now Enrolling · April 2026 Cohort",
      headline_line_1: "Ship real products.",
      headline_line_2: "Not just assignments.",
      description:
        "Maker Lab is a 40-class hands-on engineering program where students design, build, and present 10 real working products — from smart sensors to AI-powered robotic arms.",
      primary_cta_label: "Apply for Next Cohort →",
      secondary_cta_label: "See Student Projects",
      footnote:
        "★★★★★ Trusted by 200+ students · 94% completion rate · 10 shipped projects guaranteed",
    },
    {
      component: "stats_bar",
      items: [
        { component: "stat_item", value: 40, label: "Classes", sublabel: "Structured curriculum" },
        { component: "stat_item", value: 10, label: "Real Projects", sublabel: "You ship, you learn" },
        { component: "stat_item", value: 3, label: "Disciplines", sublabel: "Electronics + Design + Fabrication" },
        { component: "stat_item", value: 1, label: "Capstone", sublabel: "AI-powered Robotic Arm" },
      ],
    },
    {
      component: "differentiation",
      headline: "This isn't another coding course.",
      subtext:
        "Most programs teach concepts. We measure success by what you ship.",
      items: [
        {
          component: "feature_card",
          icon: "🔧",
          title: "Real Tools, Not Simulations",
          description:
            "You'll work with industry-grade oscilloscopes, CNC machines, and 3D printers — the same equipment used in real engineering labs.",
        },
        {
          component: "feature_card",
          icon: "📐",
          title: "Full-Stack Hardware",
          description:
            "From schematic to firmware to physical enclosure. You design, code, fabricate, and assemble every component end-to-end.",
        },
        {
          component: "feature_card",
          icon: "🤖",
          title: "AI on Real Hardware",
          description:
            "Your capstone project runs TensorFlow Lite on custom hardware. Not a Jupyter notebook — an actual working robotic arm.",
        },
        {
          component: "feature_card",
          icon: "📦",
          title: "You Own What You Build",
          description:
            "Every product you make is yours to keep. You walk out with a physical portfolio, not a PDF certificate.",
        },
      ],
    },
    {
      component: "how_it_works",
      headline: "How every class is structured",
      subtext:
        "A four-phase system designed to go from concept to working prototype — every single session.",
      phases: [
        {
          component: "phase_card",
          n: "01",
          duration: "15 min",
          title: "Theory",
          icon: "BookOpen",
          body: "The minimum you need to understand why before you build. No fluff. No filler.",
        },
        {
          component: "phase_card",
          n: "02",
          duration: "10 min",
          title: "Live Demo",
          icon: "Play",
          body: "Watch it work. See it fail. Understand the gap between theory and reality.",
        },
        {
          component: "phase_card",
          n: "03",
          duration: "60 min",
          title: "Build",
          icon: "Wrench",
          body: "Hands on the tools. No shortcuts. Real materials. Real problems. Real solutions.",
        },
        {
          component: "phase_card",
          n: "04",
          duration: "15 min",
          title: "Debug & Think",
          icon: "Bug",
          body: "What broke? Why? What would you do differently? This is where real learning happens.",
        },
      ],
    },
    {
      component: "build_journey",
      headline: "From napkin sketch to working product",
      subtext:
        "Every project follows the same arc. Every time, it gets faster.",
      stages: [
        {
          component: "journey_stage",
          key: "idea",
          name: "IDEA",
          week: "Week 1 · Concept & Requirements",
          copy: "Define what it does, who it's for, what constraints you have. Write a one-page spec before touching any tool.",
          visual: "sketch",
        },
        {
          component: "journey_stage",
          key: "design",
          name: "DESIGN",
          week: "Week 2 · Engineering Design & CAD",
          copy: "Model every component in 3D before cutting a single piece. Simulate stress, fit, and clearance.",
          visual: "cad",
        },
        {
          component: "journey_stage",
          key: "electronics",
          name: "ELECTRONICS",
          week: "Week 3 · Circuits & Firmware",
          copy: "Design your schematic, lay out your PCB, write your firmware. Wire it. Debug it. Make it reliable.",
          visual: "schematic",
        },
        {
          component: "journey_stage",
          key: "fabrication",
          name: "FABRICATION",
          week: "Week 4 · Make It Physical",
          copy: "3D print enclosures. CNC machine brackets. Hand-finish surfaces. Real tolerances. Real assembly.",
          visual: "fab",
        },
        {
          component: "journey_stage",
          key: "ship",
          name: "SHIP",
          week: "Week 5 · Present & Document",
          copy: "Demo to the cohort. Document everything. This goes in your portfolio. It's yours to keep.",
          visual: "ship",
        },
      ],
    },
    {
      component: "project_showcase",
      headline: "10 projects. Real complexity. Real pride.",
      subtext:
        "Every cohort builds all 10. Beginner to advanced. The portfolio speaks for itself.",
      projects: [
        {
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
          component: "project_card",
          number: "10",
          level: "Advanced (Capstone)",
          tier: "Advanced",
          name: "AI Robotic Arm",
          description:
            "6-DOF arm with computer vision targeting. Picks and places objects identified by a camera.",
          tags: "FPGA, TensorFlow Lite, Servo, OpenCV, CAD",
        },
      ],
    },
    {
      component: "three_d_viewer",
      headline: "The Capstone Project",
      subtext:
        "The AI Robotic Arm. Built entirely by students. Every component — designed, fabricated, coded.",
      specs: [
        { component: "capstone_spec", emoji: "⚙️", value: "6 DOF", description: "Six degrees of freedom. Full range of motion." },
        { component: "capstone_spec", emoji: "👁️", value: "Computer Vision", description: "TensorFlow Lite object detection at 15fps." },
        { component: "capstone_spec", emoji: "🖥️", value: "Custom PCB", description: "Designed in KiCad by students." },
        { component: "capstone_spec", emoji: "🖨️", value: "3D Printed", description: "Every structural part. Custom tolerances." },
        { component: "capstone_spec", emoji: "💾", value: "FPGA Control", description: "Real-time control loop on FPGA hardware." },
        { component: "capstone_spec", emoji: "📂", value: "Open Source", description: "Full code and CAD files on GitHub." },
      ],
    },
    {
      component: "learning_stack",
      headline: "Three disciplines. One program.",
      subtext:
        "Most courses teach one. We teach all three because real products need all three.",
      columns: [
        {
          component: "learning_column",
          title: "ELECTRONICS",
          accent: "blue",
          icon: "Chip",
          items: [
            "Schematic reading & design",
            "PCB layout (KiCad)",
            "Microcontroller programming (C/C++, MicroPython)",
            "Sensor integration & calibration",
            "Power system design",
            "Signal processing basics",
            "Debugging with oscilloscope",
          ].join("\n"),
        },
        {
          component: "learning_column",
          title: "ENGINEERING DESIGN",
          accent: "cyan",
          icon: "Compass",
          items: [
            "3D parametric modeling (Fusion 360)",
            "Engineering drawings & GD&T basics",
            "Tolerance stack-up analysis",
            "FEA stress simulation",
            "Design for manufacturability",
            "Bill of materials management",
            "Product documentation",
          ].join("\n"),
        },
        {
          component: "learning_column",
          title: "FABRICATION",
          accent: "purple",
          icon: "Tools",
          items: [
            "FDM 3D printing (slicer settings, supports, tolerances)",
            "CNC milling basics",
            "Laser cutting & vector preparation",
            "Hand tools & bench skills",
            "Surface finishing techniques",
            "Quality inspection",
            "Assembly & integration",
          ].join("\n"),
        },
      ],
    },
    {
      component: "outcomes",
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
      testimonials: [
        {
          component: "testimonial",
          quote:
            "I applied to 6 engineering programs. Every interviewer asked about my robotic arm. I got into my first choice.",
          name: "Arjun K.",
          role: "Grade 12 · Admitted to [University Name]",
        },
        {
          component: "testimonial",
          quote:
            "My son came home week 3 with a working IoT system he built himself. I've never seen him more proud of something he made.",
          name: "Priya S.",
          role: "Parent",
        },
        {
          component: "testimonial",
          quote:
            "I had zero experience with electronics. By week 8, I was helping my classmates debug their PCBs.",
          name: "Student",
          role: "Age 15",
        },
      ],
    },
    {
      component: "cta",
      badge_label: "Applications Open",
      headline_line_1: "The next cohort starts soon.",
      headline_line_2: "Only 20 seats per batch.",
      description:
        "Applications are reviewed individually. No prior experience required — only the drive to build.",
      primary_cta_label: "Apply Now — It's Free →",
      secondary_cta_label: "Book a 15-min Call",
      secondary_cta_url:
        "mailto:hello@makerlab.co?subject=15%20minute%20call%20request",
      footnote: "● 14 of 20 seats filled for April 2026 cohort",
    },
    {
      component: "faq",
      headline: "Common questions",
      items: [
        { component: "faq_item", question: "Do I need any prior experience?", answer: "None. The curriculum starts from absolute zero. Week 1 assumes you've never held a soldering iron or opened a CAD program. We've had complete beginners become the most advanced students by week 20." },
        { component: "faq_item", question: "What age is this program for?", answer: "Primarily Grade 9–12 (ages 14–18). Exceptional younger students have joined with parent approval and instructor assessment. There's no upper age limit for adults." },
        { component: "faq_item", question: "How long is the full program?", answer: "40 classes total. Most cohorts run 3–4 classes per week over 10–12 weeks. Intensive formats (daily classes) are available for summer cohorts." },
        { component: "faq_item", question: "What equipment do I need to bring?", answer: "Nothing. All components, tools, and machines are provided. You keep every product you build at the end." },
        { component: "faq_item", question: "Is this online or in-person?", answer: "Currently in-person only to ensure you get hands-on time with real equipment. A hybrid pilot program launches next year." },
        { component: "faq_item", question: "How is this different from a school engineering class?", answer: "School classes grade you on process and reports. We grade on one thing: does your product work? If it doesn't function by demo day, it's not done. That standard changes how you think." },
        { component: "faq_item", question: "What if I fall behind the cohort?", answer: "Every student gets a weekly mentor check-in. We adapt the pacing individually. We've never had a dropout due to difficulty — only scheduling conflicts." },
        { component: "faq_item", question: "Can I use Maker Lab for my college application?", answer: "Yes. We provide a portfolio documentation kit, project write-ups, and a letter of completion. Several alumni have used Maker Lab projects as the centerpiece of successful Ivy-track applications." },
      ],
    },
  ],
};

async function upsertHomeStory() {
  const list = await api("GET", "/stories?starts_with=home&per_page=100");
  const found =
    (list.stories ?? []).find((s) => s.slug === "home") ?? null;

  if (found) {
    await api("PUT", `/stories/${found.id}`, {
      story: {
        ...found,
        content: homeContent,
      },
      publish: 1,
      force_update: 1,
    });
    console.log(`  ↻ updated story "home" (id ${found.id}) and published`);
  } else {
    await api("POST", "/stories", {
      story: {
        name: "Home",
        slug: "home",
        content: homeContent,
      },
      publish: 1,
    });
    console.log(`  + created story "home" and published`);
  }
}

console.log(`\n🌱 Seeding Storyblok space ${SPACE_ID} (region: ${REGION})\n`);
console.log("Components:");
await upsertComponents();
console.log("\nStories:");
await upsertHomeStory();
console.log(
  "\n✨ Done. Visit https://app.storyblok.com to confirm — or reload http://localhost:3000/.\n",
);
