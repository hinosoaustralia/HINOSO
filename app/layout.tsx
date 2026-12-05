import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";


// Bodoni Moda — an elegant, high-contrast serif, exposed as a CSS variable.
// Bodoni Moda (variable, OFL) is served with the site so headlines never fall back.
const bodoni = localFont({
  src: "./fonts/BodoniModa.ttf",
  display: "swap",
  variable: "--font-bodoni",
  weight: "400 900",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500"],
});

const SITE_URL = "https://hinoso.com";

// ---- SEO ---------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HINOSO Pods — Quiet warmth, where you want it.",
    template: "%s — HINOSO",
  },
  description:
    "Four small warming pods in one round case. Place them where you want warmth, press once, and let the evening slow down. Join the HINOSO waitlist for first access.",
  keywords: [
    "HINOSO",
    "HINOSO Pods",
    "warming pods",
    "wireless warmth",
    "heat pods",
    "evening ritual",
    "Australia",
  ],
  authors: [{ name: "HINOSO" }],
  creator: "HINOSO",
  publisher: "HINOSO",
  applicationName: "HINOSO",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "HINOSO Pods — Quiet warmth, where you want it.",
    description:
      "Four small warming pods in one round case. Join the waitlist for first access and the founder price.",
    siteName: "HINOSO",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "HINOSO Pods — Quiet warmth, where you want it.",
    description:
      "Four small warming pods in one round case. Join the waitlist.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "lifestyle",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${bodoni.variable} ${inter.variable}`}>
      <body className="bg-bone text-charcoal antialiased selection:bg-sage/30">
        {children}
      </body>
    </html>
  );
}
