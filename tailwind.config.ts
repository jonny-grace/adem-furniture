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
          50: "#faf8f3",
          100: "#f5f0e6",
          200: "#e8dcc4",
          300: "#d4bc8f",
          400: "#c5a572",
          500: "#b8935a",
          600: "#a67c4d",
          700: "#8a6440",
          800: "#705238",
          900: "#5c4430",
        },
        elegant: {
          50: "#f8f7f4",
          100: "#efeee8",
          200: "#dbd8cb",
          300: "#c1bcaa",
          400: "#a89d87",
          500: "#96876f",
          600: "#7e7160",
          700: "#685d50",
          800: "#574e45",
          900: "#4a433c",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)",
        "luxury-gradient":
          "linear-gradient(to right, #c5a572 0%, #b8935a 100%)",
        "dark-gradient":
          "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.3))",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "scale-in": "scaleIn 0.8s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(50px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
