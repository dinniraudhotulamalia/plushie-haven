import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F0E6", // Cozy cream
        softrose: "#F4C6C3", // Soft rose
        dusty: "#D98A92", // Dusty rose
        oat: "#C9A98B", // Oat latte
        rosewood: "#5A3A3A", // Rosewood
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-rounded", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(90, 58, 58, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
