import { Archivo, League_Gothic } from "next/font/google";

// Only for the giant poster titles. Everything meant to be read uses the body font.
export const headingFont = League_Gothic({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

export const bodyFont = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-body",
  display: "swap"
});
