import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://siliconsaas.com";
  return ["", "/vespera", "/work", "/work/vespera", "/work/ai-efficiency", "/work/client-platform", "/services", "/studio", "/story", "/careers", "/contact"].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
}
