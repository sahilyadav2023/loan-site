// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",   // base
          600: "#1D4ED8",       // darker hover
        },
        accent: "#22D3EE",
        border: "#E5E7EB",
        surface: "#F7FAFF",
        text: "#0F172A",
        muted: "#475569",
      },
    },
  },
  plugins: [],
};
export default config;
