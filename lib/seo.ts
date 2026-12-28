import { site } from "@/content/site";

/** Absolute URL for a path on this site, with the trailing slash the static export uses. */
export function abs(path = "/"): string {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return new URL(clean, site.url).toString();
}

/**
 * Open Graph and Twitter tags for one page. A page's own openGraph replaces the site-wide
 * one in Next.js, so every page passes its share picture here (LinkedIn and WhatsApp
 * show nothing without it).
 */
export function share(o: {
  path: string;
  title: string;
  description?: string;
  image: string;
  alt: string;
  type?: "website" | "article";
}) {
  const images = [{ url: o.image, width: 1200, height: 630, alt: o.alt }];
  return {
    openGraph: {
      type: o.type ?? "website",
      url: o.path,
      title: o.title,
      description: o.description,
      siteName: site.name,
      locale: "en_US",
      images,
    },
    twitter: { card: "summary_large_image" as const, title: o.title, description: o.description, images: [o.image] },
  };
}

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/me/saif-720.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  sameAs: [site.linkedin, site.github].filter(Boolean),
  knowsAbout: [
    "WordPress development",
    "Website performance optimization",
    "Core Web Vitals",
    "Technical SEO",
    "Google Analytics 4",
    "Google Tag Manager",
    "Shopify",
    "Kajabi",
    "Webflow",
  ],
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
