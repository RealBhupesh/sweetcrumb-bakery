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
        // Poster inks, the same in both themes
        red: "#DE2F14",
        yellow: "#FFC72E",
        pink: "#FFC4D8",
        blue: "#1F3BC6",
        green: "#0B6B45",
        coal: "#121212"
      },
      fontFamily: {
        display: ["var(--font-heading)", "Impact", "Arial Narrow", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [forms]
};

export default config;
