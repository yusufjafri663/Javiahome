import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: "#C9A96E",
          champagne: "#F7E7CE",
          charcoal: "#1A1A2E",
          midnight: "#0F0F1A",
          pearl: "#F8F6F3",
          slate: "#2D2D3A",
          bronze: "#B08D57",
        },
        dark: {
          900: "#0A0A0F",
          800: "#111118",
          700: "#1A1A25",
          600: "#232333",
          500: "#2D2D40",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
