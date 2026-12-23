import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
// Preview only: three font pairs to compare (?font=a|b|c)
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#050A17" },
  ],
  colorScheme: "light dark",
};

// Runs before the first paint: picks the saved theme, or the visitor's system setting,
// so the page never flashes the wrong colours.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;try{var f=new URLSearchParams(location.search).get('font');if(f)d.dataset.font=f}catch(e){}d.style.colorScheme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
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
      </body>
    </html>
  );
}
