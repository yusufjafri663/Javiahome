import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#e5e7eb",
        ink: "#000000",
        paper: "#ffffff",
        fog: "#979797",
        ash: "#444444",
        mist: "#f3f3f3",
        smoke: "#2f2f2f",
        accent: "#d1ffca",
        alert: "#fff100",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        card: "32px",
        btn: "8px",
        hero: "64px",
        nav: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
