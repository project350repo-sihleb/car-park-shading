import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://carparkshading.online-web.co.za", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
