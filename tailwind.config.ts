import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

// Theme colours are defined as CSS variables in app/globals.css (light and dark).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        card: token("card"),
        oat: token("oat"),
        linen: token("linen"),
        ink: token("ink"),
        brand: token("brand"),
        "on-brand": token("on-brand"),
        // Fixed in both themes
        moss: "#26382D",
        brass: "#CDAA74",
        espresso: "#1B1310",
        milk: "#FAF8F4"
      },
      fontFamily: {
        display: ["var(--font-heading)", "Optima", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [forms]
};

export default config;
