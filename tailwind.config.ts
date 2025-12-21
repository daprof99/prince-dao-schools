import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#105e35", // Deep Forest Green
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#fbc52e", // Golden Yellow
          foreground: "#105e35",
        },
        accent: {
          DEFAULT: "#ea3c31", // Red
          foreground: "#ffffff",
        },
        background: "#ffffff",
        surface: "#f8f9fa",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-merriweather)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
