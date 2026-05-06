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

// Static placeholder blocks — sections rendered from hardcoded data in code.
// Their fields will be filled in as each section gets migrated to Storyblok.
const staticSection = (name, displayName) => ({
  name,
  display_name: displayName,
  is_nestable: true,
  schema: {
    _note: {
      type: "textarea",
      pos: 0,
      description:
        "This section currently renders hardcoded content from code. Migrate fields here when ready.",
    },
  },
});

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
  staticSection("hero", "Hero"),
  staticSection("stats_bar", "Stats Bar"),
  staticSection("how_it_works", "How It Works"),
  staticSection("build_journey", "Build Journey"),
  staticSection("project_showcase", "Project Showcase"),
  staticSection("three_d_viewer", "3D Viewer"),
  staticSection("learning_stack", "Learning Stack"),
  staticSection("outcomes", "Outcomes"),
  staticSection("cta", "CTA"),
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
    { component: "hero" },
    { component: "stats_bar" },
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
    { component: "how_it_works" },
    { component: "build_journey" },
    { component: "project_showcase" },
    { component: "three_d_viewer" },
    { component: "learning_stack" },
    { component: "outcomes" },
    { component: "cta" },
    {
      component: "faq",
      headline: "Common questions",
      items: [
        {
          component: "faq_item",
          question: "Do I need any prior experience?",
          answer:
            "None. The curriculum starts from absolute zero. Week 1 assumes you've never held a soldering iron or opened a CAD program. We've had complete beginners become the most advanced students by week 20.",
        },
        {
          component: "faq_item",
          question: "What age is this program for?",
          answer:
            "Primarily Grade 9–12 (ages 14–18). Exceptional younger students have joined with parent approval and instructor assessment. There's no upper age limit for adults.",
        },
        {
          component: "faq_item",
          question: "How long is the full program?",
          answer:
            "40 classes total. Most cohorts run 3–4 classes per week over 10–12 weeks. Intensive formats (daily classes) are available for summer cohorts.",
        },
        {
          component: "faq_item",
          question: "What equipment do I need to bring?",
          answer:
            "Nothing. All components, tools, and machines are provided. You keep every product you build at the end.",
        },
        {
          component: "faq_item",
          question: "Is this online or in-person?",
          answer:
            "Currently in-person only to ensure you get hands-on time with real equipment. A hybrid pilot program launches next year.",
        },
        {
          component: "faq_item",
          question: "How is this different from a school engineering class?",
          answer:
            "School classes grade you on process and reports. We grade on one thing: does your product work? If it doesn't function by demo day, it's not done. That standard changes how you think.",
        },
        {
          component: "faq_item",
          question: "What if I fall behind the cohort?",
          answer:
            "Every student gets a weekly mentor check-in. We adapt the pacing individually. We've never had a dropout due to difficulty — only scheduling conflicts.",
        },
        {
          component: "faq_item",
          question: "Can I use Maker Lab for my college application?",
          answer:
            "Yes. We provide a portfolio documentation kit, project write-ups, and a letter of completion. Several alumni have used Maker Lab projects as the centerpiece of successful Ivy-track applications.",
        },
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
