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
        // Legacy utility names resolve to the single site token system.
        white: "var(--color-surface)",
        black: "var(--color-brand-primary)",
        slate: {
          50: "var(--color-bg-base)",
          100: "var(--color-surface-hover)",
          200: "var(--color-border)",
          300: "var(--color-border-hover)",
          400: "var(--color-text-muted)",
          500: "var(--color-text-muted)",
          600: "var(--color-text-body)",
          700: "var(--color-text-body)",
          800: "var(--color-brand-primary)",
          900: "var(--color-text-primary)",
          950: "var(--color-brand-primary)",
        },
        zinc: {
          50: "var(--color-text-inverse)",
          100: "var(--color-text-inverse)",
          200: "var(--color-text-inverse)",
          300: "var(--color-text-muted)",
          400: "var(--color-text-muted)",
          500: "var(--color-text-muted)",
          600: "var(--color-text-body)",
          700: "var(--color-border-hover)",
          800: "var(--color-border)",
          900: "var(--color-surface-hover)",
          950: "var(--color-brand-primary)",
        },
        sky: {
          100: "color-mix(in srgb, var(--color-brand-accent) 12%, var(--color-surface))",
          200: "color-mix(in srgb, var(--color-brand-accent) 24%, var(--color-surface))",
          300: "color-mix(in srgb, var(--color-brand-accent) 42%, var(--color-surface))",
          400: "var(--color-brand-accent)",
          500: "var(--color-brand-accent)",
          600: "var(--color-brand-accent)",
          700: "var(--color-brand-accent-hover)",
          900: "var(--color-brand-accent-hover)",
        },
        emerald: {
          100: "color-mix(in srgb, var(--color-brand-accent) 12%, var(--color-surface))",
          200: "color-mix(in srgb, var(--color-brand-accent) 24%, var(--color-surface))",
          300: "color-mix(in srgb, var(--color-brand-accent) 42%, var(--color-surface))",
          400: "var(--color-brand-accent)",
          500: "var(--color-brand-accent)",
          600: "var(--color-brand-accent-hover)",
        },
        graphite: {
          950: "var(--color-brand-primary)",
          900: "var(--color-surface-hover)",
          850: "var(--color-border-hover)",
          800: "var(--color-border)",
        },
        signal: {
          DEFAULT: "var(--color-brand-accent)",
          bright: "var(--color-brand-accent)",
          muted: "var(--color-brand-accent-hover)",
        },
        ocean: {
          deep: "var(--color-brand-primary)",
          surface: "var(--color-surface-hover)",
          muted: "var(--color-border)",
        },
        studio: {
          white: "var(--color-surface)",
          ink: "var(--color-text-primary)",
        },
        accent: {
          gold: "var(--color-brand-accent)",
          amber: "var(--color-brand-accent-hover)",
        },
        "navy-deep": "var(--color-brand-primary)",
        gold: {
          DEFAULT: "var(--color-brand-accent)",
          muted: "var(--color-brand-accent-hover)",
        },
        "surface-light": "var(--color-surface)",
        "surface-muted": "var(--color-surface-hover)",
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
