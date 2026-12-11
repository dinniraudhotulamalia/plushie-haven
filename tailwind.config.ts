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
      keyframes: {
        // "tuing-tuing": melompat, lalu gepeng sedikit saat mendarat
        boing: {
          "0%, 100%": { transform: "translateY(0) scale(1, 1)" },
          "35%": { transform: "translateY(-22px) scale(0.96, 1.05)" },
          "55%": { transform: "translateY(0) scale(1.07, 0.93)" },
          "70%": { transform: "translateY(-8px) scale(0.99, 1.02)" },
          "85%": { transform: "translateY(0) scale(1.02, 0.98)" },
        },
        pop: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        boing: "boing 1.6s ease-in-out infinite",
        pop: "pop 0.5s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
