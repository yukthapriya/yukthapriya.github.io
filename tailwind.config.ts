import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        indigo: { 50: "#fff4ee", 100: "#ffe3d3", 200: "#ffcbb0", 300: "#ffb08f", 400: "#ff8a5b", 500: "#ff6a3a", 600: "#e8512a", 700: "#b83f20", 800: "#7a2c18", 900: "#4a1c10" },
        violet: { 100: "#fdf0c8", 200: "#f9e29c", 300: "#f6d27a", 400: "#f2c14e", 500: "#e0a82e", 600: "#b98620" },
        cyan: { 100: "#d8f2e8", 200: "#b6e6d6", 300: "#8ad8c2", 400: "#5fbfa5", 500: "#44a58b", 600: "#33826d" },
        slate: { 100: "#f1ebe2", 200: "#e4dccf", 300: "#cfc5b6", 400: "#a39a8d", 500: "#7d756a", 600: "#5c554c", 700: "#443e37", 800: "#2a2622", 900: "#1b1815" },
        ink: "#0b0908",
        navy: "#120e0c",
        panel: "#16110f",
        line: "rgba(240,205,175,0.14)",
        indigo2: "#ff8a5b",
        electric: "#7fa9d9",
        violet2: "#f2c14e",
        cyan2: "#5fbfa5",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
