import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        "bg-base": "var(--bg-base)",
        "bg-surface": "var(--bg-surface)",
        "bg-elevated": "var(--bg-elevated)",
        border: "var(--border)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "accent-blue": "var(--accent-blue)",
        "accent-cyan": "var(--accent-cyan)",
        "accent-purple": "var(--accent-purple)",
        "accent-warm": "var(--accent-warm)",
      },
      boxShadow: {
        glow: "0 0 30px var(--glow-blue)",
        "glow-sm": "0 0 20px var(--glow-cyan)",
        "elevated-dark": "var(--shadow-md, 0 4px 24px rgba(0,0,0,0.06))",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(59,130,246,0.2) 0%, transparent 60%)",
        "cta-gradient": "linear-gradient(135deg, #1e3a8a 0%, #0e7490 100%)",
      },
      spacing: {
        section: "4.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
