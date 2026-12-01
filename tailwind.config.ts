import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#F5F4F0",
          deep: "#FFFFFF",
          surface: "#EFECE6",
          border: "#E5E4DF",
        },
        crimson: {
          DEFAULT: "#18181B",
          dark: "#141413",
          light: "#3F3F46",
          glow: "rgba(24, 24, 27, 0.08)",
        },
        abyssal: {
          DEFAULT: "#E8E6E0",
          deep: "#F2F0EA",
          light: "#D6D3CB",
        },
        ice: {
          DEFAULT: "#18181B",
          glow: "#27272A",
          dim: "rgba(24, 24, 27, 0.06)",
        },
        text: {
          main: "#141413",
          muted: "#5C5C58",
          dim: "#8E8E87",
        },
      },
      fontFamily: {
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
        arcade: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "arcade-glow": "0 4px 14px rgba(20, 20, 19, 0.08)",
        "crimson-glow": "0 8px 24px rgba(20, 20, 19, 0.06)",
        "blue-halo": "0 12px 32px rgba(20, 20, 19, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
