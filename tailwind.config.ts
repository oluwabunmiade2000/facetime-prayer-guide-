import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a0f2e",
          mid: "#111a45",
          card: "#16205a",
        },
        gold: {
          DEFAULT: "#c9a84c",
          light: "#e8c96d",
          pale: "#fdf3dc",
        },
        cream: {
          DEFAULT: "#faf7f0",
          mid: "#f0e8d8",
        },
        purple: {
          deep: "#3d2b6e",
          light: "#6b4fa0",
        },
      },
      fontFamily: {
        playfair: ["Playfair Display", "Georgia", "serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
