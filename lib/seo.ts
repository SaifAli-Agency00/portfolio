import { site } from "@/content/site";

/** Absolute URL for a path on this site, with the trailing slash the static export uses. */
export function abs(path = "/"): string {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return new URL(clean, site.url).toString();
}

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/og.png`,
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
