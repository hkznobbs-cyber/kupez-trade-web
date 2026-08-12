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
        ocean: {
          deep: "#0B132B",
          surface: "#1C2541",
          muted: "#243B6B",
        },
        studio: {
          white: "#F8FAFC",
          ink: "#0F172A",
        },
        accent: {
          gold: "#C5A059",
          amber: "#D97706",
        },
        "navy-deep": "#0B132B",
        gold: {
          DEFAULT: "#C5A059",
          muted: "#C5A059",
        },
        "surface-light": "#F8FAFC",
        "surface-muted": "#F1F5F9",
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
