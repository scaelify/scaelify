import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Effects from "@/components/ui/Effects";
import Preloader from "@/components/ui/Preloader";
import { site } from "@/data/content";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "SCAELIFY — Digital Marketing & Creative Growth Agency | Scale Smarter",
  description: site.description,
  keywords: ["SCAELIFY", "digital marketing agency", "creative agency", "brand strategy", "performance marketing", "content production"],
  openGraph: {
    title: "SCAELIFY — Scale Smarter",
    description: site.description,
    type: "website",
    images: [{ url: "/assets/thumbnails/hero-poster.jpg", width: 1280, height: 720, alt: "SCAELIFY brand film" }],
  },
  twitter: { card: "summary_large_image", title: "SCAELIFY — Scale Smarter", description: site.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Preloader />
        <a href="#services" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-2 focus:text-ink">Skip to content</a>
        <Effects />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
