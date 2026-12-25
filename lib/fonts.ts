import { Caprasimo, Figtree } from "next/font/google";

export const headingFont = Caprasimo({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: "400"
});

export const bodyFont = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});
