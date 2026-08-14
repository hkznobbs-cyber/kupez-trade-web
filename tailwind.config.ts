import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        graphite: {
          950: "#09090b",
          900: "#18181b",
          850: "#202024",
          800: "#27272a",
        },
        signal: {
          DEFAULT: "#34d399",
          bright: "#6ee7b7",
          muted: "#10b981",
        },
        ocean: {
          deep: "#09090b",
          surface: "#18181b",
          muted: "#27272a",
        },
        studio: {
          white: "#fafafa",
          ink: "#fafafa",
        },
        accent: {
          gold: "#34d399",
          amber: "#34d399",
        },
        "navy-deep": "#09090b",
        gold: {
          DEFAULT: "#34d399",
          muted: "#10b981",
        },
        "surface-light": "#18181b",
        "surface-muted": "#18181b",
      },
      transitionTimingFunction: {
        enterprise: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
