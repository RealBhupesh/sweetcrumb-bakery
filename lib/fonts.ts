import { League_Gothic, Newsreader } from "next/font/google";

export const headingFont = League_Gothic({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

export const bodyFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});
