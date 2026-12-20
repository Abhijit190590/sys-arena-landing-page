import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    ...[
      "/freelance/final-year-projects",
      "/freelance/landing-pages",
      "/freelance/web-apps",
    ].map((path) => ({
      url: new URL(path, SITE.url).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
