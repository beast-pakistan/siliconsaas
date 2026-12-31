import type { Metadata } from "next";
import { studio } from "./site";
export const base = new URL(
  process.env.SITE_URL || "https://siliconsaas.vercel.app",
).origin;
export const organization = {
  "@type": "Organization",
  "@id": base + "/#studio",
  url: base,
  name: studio.name,
  email: studio.email,
  foundingDate: String(studio.founded),
  founder: { "@type": "Person", name: studio.founder },
};
export function Schema({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function meta(
  path: string,
  name: string,
  description: string,
  date?: string,
  cover?: { src: string; alt: string },
): Metadata {
  const title = name + " — " + studio.name;
  const images = [
    {
      url: base + (cover?.src ?? (path.startsWith("/vespera") ? "/social/vespera" : "/social/studio")),
      width: 1200,
      height: 630,
      alt: cover?.alt ?? (path.startsWith("/vespera")
        ? "Vespera by SiliconSaaS"
        : "SiliconSaaS software product studio"),
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: base + path },
    openGraph: {
      title,
      description,
      url: base + path,
      siteName: studio.name,
      images,
      ...(date
        ? { type: "article", publishedTime: date }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
