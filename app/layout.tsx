import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "./globals.css";
import { site } from "@/content/site";
import Header from "@/components/Header";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | WordPress Speed Optimization & Technical SEO`,
    template: `%s | ${site.name}`,
  },
  description:
    "WordPress speed optimization, technical SEO and GA4 lead tracking by Saif Ali. I make WordPress, Shopify and Kajabi sites faster and easier to find. Free audit.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
  openGraph: {
    title: `${site.name}, ${site.role}`,
    description: "Building websites. Improving performance. Solving technical problems.",
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Saif Ali, Web Developer & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#17120E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script src="/fx.js" defer />
        <Analytics />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
