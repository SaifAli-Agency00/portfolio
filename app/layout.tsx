import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { site } from "@/content/site";
import Header from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Saif Ali builds and improves websites on WordPress, Shopify, Kajabi and Webflow, with a focus on speed, technical SEO and conversion tracking.",
  openGraph: {
    title: `${site.name}, ${site.role}`,
    description: "Building websites. Improving performance. Solving technical problems.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Saif Ali, Web Developer & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#060B16",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script src="/fx.js" defer />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="scrollbar" aria-hidden="true" />
        <div className="spotlight" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
