import { Hanken_Grotesk, Marcellus } from "next/font/google";

export const headingFont = Marcellus({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: "400"
});

export const bodyFont = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});
