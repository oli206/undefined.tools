import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://undefined.tools",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://undefined.tools/system-design-atlas",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
