import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#f1ece2",
          deep: "#e7e0d2",
          sheet: "var(--sheet)",
        },
        ink: {
          DEFAULT: "#15130f",
          soft: "#24211b",
          muted: "#6e675b",
        },
        gold: {
          DEFAULT: "#a9833f",
          light: "#d1b07a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Noto Serif", "serif"],
        song: ["Songti SC", "var(--font-song)", "Noto Serif SC", "serif"],
        sans: ["var(--font-sans)", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "PingFang SC", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      maxWidth: {
        frame: "1600px",
      },
    },
  },
  plugins: [],
};

export default config;
