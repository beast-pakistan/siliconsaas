import { Suspense } from "react";
import "./globals.css";
import { PageContent } from "../components/PageContent";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { Analytics } from "../components/Analytics";
import { base, Schema, organization } from "../lib/seo";
export const metadata = {
  metadataBase: new URL(base),
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <PageContent>{children}</PageContent>
        <Analytics />
        <Suspense fallback={null}>
          <SiteFooter />
        </Suspense>
        <Schema
          data={[
            organization,
            {
              "@type": "WebSite",
              url: base,
              name: organization.name,
              publisher: { "@id": organization["@id"] },
            },
          ]}
        />
      </body>
    </html>
  );
}
