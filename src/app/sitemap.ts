import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/profile`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/card`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
