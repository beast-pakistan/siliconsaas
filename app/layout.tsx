import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "SiliconSaaS — Software that stays useful",
  description: "SiliconSaaS builds client-owned software, Vespera, and efficient AI applications.",
  metadataBase: new URL("https://siliconsaas.com"),
  openGraph: { title: "SiliconSaaS — Software that stays useful", description: "Client-owned software, Vespera, and efficient AI applications.", url: "https://siliconsaas.com", siteName: "SiliconSaaS", type: "website" },
  twitter: { card: "summary_large_image", title: "SiliconSaaS", description: "Software that stays useful." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
