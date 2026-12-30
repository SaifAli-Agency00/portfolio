import type { MetadataRoute } from "next";
import { caseStudies, pagesUpdated } from "@/content/site";
import { publishedPosts as posts } from "@/content/posts";
import { servicePages } from "@/content/servicePages";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts.map((p) => p.updated ?? p.date).sort().at(-1);
  return [
    { url: abs("/"), lastModified: pagesUpdated, changeFrequency: "monthly", priority: 1 },
    { url: abs("/free-audit"), lastModified: pagesUpdated, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: pagesUpdated, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: abs("/blog"), lastModified: newest, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((c) => ({ url: abs(`/work/${c.slug}`), lastModified: pagesUpdated, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
