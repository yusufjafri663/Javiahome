import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#faf7f2",
          100: "#f3ede1",
          200: "#e6d9c2",
          300: "#d5be9b",
          400: "#c4a173",
          500: "#b8895a",
          600: "#a97448",
          700: "#8c5c3d",
          800: "#724b36",
          900: "#5e3f2f",
          950: "#332018",
        },
        luxury: {
          gold: "#C9A96E",
          champagne: "#F7E7CE",
          charcoal: "#1A1A2E",
          midnight: "#0F0F1A",
          pearl: "#F8F6F3",
          ivory: "#FFFFF0",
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
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "slide-in-left": "slideInLeft 0.8s ease-out forwards",
        "slide-in-right": "slideInRight 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(201, 169, 110, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(201, 169, 110, 0.6)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "luxury-gradient":
          "linear-gradient(135deg, #1A1A2E 0%, #0F0F1A 50%, #1A1A2E 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #C9A96E 0%, #B08D57 50%, #C9A96E 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
