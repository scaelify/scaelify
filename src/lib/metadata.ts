import type { Metadata } from "next";

/** Title, description, canonical URL and share cards for one page. */
export function pageMetadata({ title, description, path, image = "/assets/thumbnails/hero-poster.jpg" }:
  { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | SCAELIFY`, description, url: path, siteName: "SCAELIFY", type: "website", images: [{ url: image, alt: "SCAELIFY" }] },
    twitter: { card: "summary_large_image", title: `${title} | SCAELIFY`, description, images: [image] },
  };
}
