import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "hsl(var(--navy))",
          light: "hsl(var(--navy-light))",
          dark: "hsl(var(--navy-dark))",
        },
        crimson: {
          DEFAULT: "hsl(var(--crimson))",
          light: "hsl(var(--crimson-light))",
          dark: "hsl(var(--crimson-dark))",
        },
        steel: {
          DEFAULT: "hsl(var(--steel))",
          light: "hsl(var(--steel-light))",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Outfit", "sans-serif"],
      },
      animation: {
        scroll: "scroll 30s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px hsl(var(--crimson) / 0.3)" },
          "50%": { boxShadow: "0 0 40px hsl(var(--crimson) / 0.6)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
