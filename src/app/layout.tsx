import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FluidBackground from "@/components/motion/FluidBackground";
import PageTransition from "@/components/motion/PageTransition";
import ScrollAnimations from "@/components/motion/ScrollAnimations";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import { site } from "@/data/content";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SCAELIFY - Digital Marketing & Creative Growth Agency | Scale Smarter",
    template: "%s | SCAELIFY",
  },
  description: site.description,
  keywords: ["SCAELIFY", "digital marketing agency", "creative agency", "brand strategy", "performance marketing", "content production"],
  openGraph: {
    title: "SCAELIFY - Scale Smarter",
    description: site.description,
    siteName: "SCAELIFY",
    type: "website",
    images: [{ url: "/assets/logo/scaelify-logo.svg", width: 1280, height: 720, alt: "SCAELIFY brand film" }],
  },
  twitter: { card: "summary_large_image", title: "SCAELIFY — Scale Smarter", description: site.description },
};

export const viewport: Viewport = { themeColor: "#070B0D", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <Preloader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-2 focus:text-ink">Skip to content</a>
        <FluidBackground />
        <SmoothScroll />
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <ScrollAnimations />
        <PageTransition />
      </body>
    </html>
  );
}
