import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101C35",
        brand: "#246BFD",
        growth: "#16A47B",
        surface: "#F5F7FB",
        ink: "#17243B",
        muted: "#64748B",
        line: "#E6EAF0",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(16, 28, 53, 0.04), 0 8px 24px rgba(16, 28, 53, 0.04)",
        elevated: "0 12px 32px rgba(16, 28, 53, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
