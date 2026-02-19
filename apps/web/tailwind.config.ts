import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  // CRITICAL: This tells Tailwind where to look for classes
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-void)",
        foreground: "var(--text-primary)",
      },
      // ... keep your animation/keyframes extensions here if they exist
    },
  },
  plugins: [],
};
export default config;