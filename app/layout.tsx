import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { site } from "@/content/site";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import ScrollBar from "@/components/ScrollBar";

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
  },
};

export const viewport: Viewport = {
  themeColor: "#13233B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <ScrollBar />
        <Header />
        <main id="main">{children}</main>
        <Reveal />
      </body>
    </html>
  );
}
