import type { MetadataRoute } from "next";
import { site } from "@/data/content";
import { nav } from "@/data/navigation";
import { work } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...nav.map((item) => item.href), ...work.map((item) => `/work/${item.id}`)];
  return pages.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}`, priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8 }));
}
