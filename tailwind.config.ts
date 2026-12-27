import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#131514",
        "ink-deep": "#0B0B0B",
        "ink-card": "#161816",
        lime: "#B2EC36",
        "lime-dark": "#72CD32",
        body: "rgba(254,254,254,0.72)",
        quiet: "rgba(254,254,254,0.56)",
        line: "rgba(254,254,254,0.12)",
      },
      fontFamily: {
        // CSS variables are set on <html> by next/font in app/layout.tsx
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: { "lime-gradient": "linear-gradient(180deg, #72CD32 0%, #B2EC36 100%)" },
      keyframes: {
        "nav-in": { from: { opacity: "0", transform: "translateY(-90px)" }, to: { opacity: "1", transform: "none" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        "nav-in": "nav-in 700ms cubic-bezier(0.22,1,0.36,1) both",
        "fade-up": "fade-up 450ms cubic-bezier(0.22,1,0.36,1) both",
        orbit: "spin 60s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
