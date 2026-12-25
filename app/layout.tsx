import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { headingFont, bodyFont } from "@/lib/fonts";
import { photo } from "@/lib/images";
import { CookieClip } from "@/components/ui/CookieClip";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s | SweetCrumb Bakery",
    default: "SweetCrumb Bakery | Freshly baked happiness, every day"
  },
  description:
    "SweetCrumb Bakery crafts handcrafted cakes, pastries, breads, and desserts daily using 100% preservative-free ingredients.",
  keywords: [
    "bakery",
    "cakes",
    "pastries",
    "artisan bread",
    "desserts",
    "handmade",
    "local bakery",
    "custom cakes",
    "SweetCrumb Bakery"
  ],
  openGraph: {
    title: "SweetCrumb Bakery",
    description:
      "Freshly baked happiness, every day. Discover handcrafted cakes, pastries, breads, and desserts at SweetCrumb Bakery.",
    type: "website",
    locale: "en_US",
    url: "https://sweetcrumb-bakery.example.com",
    siteName: "SweetCrumb Bakery",
    images: [
      {
        url: photo("1483695028939-5bb13f8648b0", 1200),
        width: 1200,
        height: 630,
        alt: "SweetCrumb Bakery display of cakes and pastries"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "SweetCrumb Bakery",
    description: "Freshly baked happiness, every day.",
    images: [photo("1483695028939-5bb13f8648b0", 1200)],
    creator: "@sweetcrumbbakery"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <a
            href="#main"
            className="btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0"
          >
            Skip to content
          </a>
          <CookieClip />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
