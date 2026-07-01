import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/site";
import { JsonLd } from "@/components/shared/JsonLd";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FAM JAM Family Restaurant | Pure Veg Dining in Dwarka, Delhi",
    template: "%s | FAM JAM Family Restaurant",
  },
  description:
    "FAM JAM is a 100% pure vegetarian family restaurant in Sector 11, Dwarka, New Delhi. North Indian, Indo-Chinese & multicuisine dining, table reservations, birthday & kitty party bookings, takeaway and delivery.",
  keywords: [
    "pure veg restaurant Dwarka",
    "vegetarian restaurant Sector 11 Dwarka",
    "family restaurant Delhi",
    "birthday party venue Dwarka",
    "kitty party venue Dwarka",
    "FAM JAM Family Restaurant",
    "veg food near me Dwarka",
  ],
  authors: [{ name: "FAM JAM Family Restaurant" }],
  creator: "Vashisth Enterprises",
  publisher: "FAM JAM Family Restaurant",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "FAM JAM Family Restaurant",
    title: "FAM JAM Family Restaurant | Dwarka's #1 Pure Vegetarian Dining",
    description:
      "100% pure vegetarian family dining in Sector 11, Dwarka. Reserve a table, host a celebration, or order online.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "FAM JAM Family Restaurant, Dwarka" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAM JAM Family Restaurant | Dwarka's #1 Pure Vegetarian Dining",
    description:
      "100% pure vegetarian family dining in Sector 11, Dwarka. Where Family Meets Flavor.",
    images: ["/og-image.jpg"],
  },
  category: "Restaurant",
  formatDetection: { telephone: true },
  other: { "theme-color": "#d49653" },
};

export const viewport: Viewport = {
  themeColor: "#d49653",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full antialiased">
        {children}
      </body>
    </html>
  );
}
