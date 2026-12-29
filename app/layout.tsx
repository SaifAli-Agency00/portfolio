import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "./globals.css";
import { site } from "@/content/site";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsApp";
import Analytics from "@/components/Analytics";
import WebVitals from "@/components/WebVitals";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Freelance WordPress Developer & Technical SEO Specialist`,
    template: `%s | ${site.name}`,
  },
  description:
    "Freelance WordPress developer and technical SEO specialist in Karachi. Website speed optimization, technical SEO audits and GA4 setup, with a free website audit.",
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
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Saif Ali, freelance WordPress developer and technical SEO specialist" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#050A17" },
  ],
  colorScheme: "light dark",
};

// Runs before the first paint: picks the saved theme, or the visitor's system setting,
// so the page never flashes the wrong colours.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;d.style.colorScheme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Body font, fetched in parallel with the CSS so it's ready before the first paint. */}
        <link rel="preload" href="/fonts/instrument-sans-latin-wght.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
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
        <WhatsAppFloat />
        <WebVitals />
      </body>
    </html>
  );
}
