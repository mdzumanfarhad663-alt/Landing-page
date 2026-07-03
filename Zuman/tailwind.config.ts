import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#071326",
        midnight: "#0b1f3a",
        solar: "#ffc83d",
        sun: "#ffec8a",
        eco: "#72f2aa"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 38px rgba(255, 200, 61, 0.26)",
        eco: "0 0 34px rgba(114, 242, 170, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
