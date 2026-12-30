import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { JsonLd } from "@/components/ui/json-ld";
import { MotionProvider } from "@/components/ui/motion-provider";
import { PageTransition } from "@/components/ui/page-transition";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Phone numbers are linked by hand; stop iOS from restyling them.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#19191a" };

const address = {
  "@type": "PostalAddress",
  addressLocality: site.location.city,
  addressRegion: site.location.region,
  addressCountry: "IN",
};

const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      description: site.description,
      email: site.email,
      telephone: site.phone.e164,
      address,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: site.phone.e164, email: site.email, areaServed: "IN" },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      image: `${site.url}/opengraph-image`,
      telephone: site.phone.e164,
      email: site.email,
      address,
      parentOrganization: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <JsonLd data={businessSchema} />
        <a href="#main" className="fixed top-2 left-2 z-[60] -translate-y-20 bg-white px-5 py-3 font-medium text-ink focus:translate-y-0">
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
            <PageTransition>{children}</PageTransition>
          </main>
        </MotionProvider>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
