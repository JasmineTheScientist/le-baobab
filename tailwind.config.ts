import type { Config } from "tailwindcss";

/**
 * Palette "bistrot africain haut de gamme" :
 * crème chaud (fond), terracotta (accent), brun espresso (sections sombres).
 * Toutes les combinaisons texte/fond utilisées respectent WCAG AA (≥ 4.5:1).
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FAF5EE", // fond principal
          100: "#F4EADD", // fond alterné
          200: "#E9D9C4", // bordures douces
        },
        terracotta: {
          DEFAULT: "#A9481F", // accent sur fond clair (5.3:1 sur crème)
          light: "#E8956B", // accent sur fond sombre (7.6:1 sur espresso)
          dark: "#8A3A18", // hover
        },
        espresso: {
          DEFAULT: "#22150F", // sections sombres / texte principal
          800: "#2E1E16",
          700: "#3D2A1F",
        },
        bark: "#5C4536", // texte secondaire sur crème (8.2:1)
        sand: "#D9C6B0", // texte secondaire sur espresso (10.7:1)
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(34,21,15,.04), 0 8px 24px -8px rgba(34,21,15,.12)",
        lift: "0 2px 4px rgba(34,21,15,.06), 0 20px 40px -12px rgba(34,21,15,.22)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up .8s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
