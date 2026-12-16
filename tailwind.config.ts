import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        wine: "#5A0F1C",
        "wine-mid": "#8C2F39",
        rose: "#C9A6A6",
        ivory: "#F5F2EF",
        ink: "#2B2B2B",
        muted: "#3C3734",
      },
      fontFamily: {
        serif: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 16px 40px -28px rgba(90, 15, 28, 0.45)",
      },
      maxWidth: {
        page: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
