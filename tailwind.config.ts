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
        sugar: token("sugar"),
        custard: token("custard"),
        ink: token("ink"),
        cherry: token("cherry"),
        "on-cherry": token("on-cherry"),
        // Fixed in both themes
        awning: "#B80E3A",
        butter: "#FFD95A",
        jam: "#3B0D1E",
        icing: "#FFF3F5"
      },
      fontFamily: {
        display: ["var(--font-heading)", "Cooper Black", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [forms]
};

export default config;
