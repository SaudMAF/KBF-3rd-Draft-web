import type { Config } from "tailwindcss";

/**
 * Tailwind is wired up per the brief (Next.js + Tailwind). The KBF design
 * system itself lives as CSS custom properties in app/globals.css to keep the
 * rebuild pixel-perfect; these tokens are mirrored here so Tailwind utilities
 * (e.g. text-ink, bg-primary) resolve to the same values when used.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--primary)",
          deep: "var(--primary-deep)",
          press: "var(--primary-press)",
          soft: "var(--primary-soft)",
          subdued: "var(--primary-subdued)",
          wash: "var(--primary-wash)",
        },
        ink: {
          DEFAULT: "var(--ink)",
          2: "var(--ink-2)",
          mute: "var(--ink-mute)",
        },
        canvas: {
          DEFAULT: "var(--canvas)",
          soft: "var(--canvas-soft)",
          cream: "var(--canvas-cream)",
        },
        hairline: "var(--hairline)",
      },
      fontFamily: {
        sans: ["Inter Tight", "Inter", "Cairo", "system-ui", "sans-serif"],
        heading: ["Inter", "Cairo", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        ar: ["Cairo", "Inter Tight", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
