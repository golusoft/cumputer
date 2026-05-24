import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/programs", "/internship", "/services", "/blog", "/contact"];
  const now = new Date();
  return routes.map((r) => ({
    url: `${siteConfig.url}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1.0 : 0.8,
  }));
}
