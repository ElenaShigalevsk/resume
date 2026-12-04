import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Project pages (/work/*) are noindex, so only the home page is listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
