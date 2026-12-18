import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/posts";
import { site } from "@/content/site";
import { abs, breadcrumbs, person } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import AuditCta from "@/components/AuditCta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog: WordPress speed, technical SEO and GA4 tracking",
  description:
    "Practical articles on making WordPress sites faster, fixing technical SEO and tracking leads with GA4 and Google Tag Manager, by Saif Ali.",
  alternates: { canonical: "/blog/" },
  openGraph: { url: "/blog/", title: `Blog: WordPress speed, technical SEO and GA4 tracking | ${site.name}` },
};

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const list = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Blog",
            "@id": abs("/blog") + "#blog",
            name: `${site.name} blog`,
            url: abs("/blog"),
            author: { "@id": person["@id"] },
            blogPost: list.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })),
          },
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
        ]}
      />
      <header className="page-hero">
        <div className="wrap">
          <p className="kicker">The blog</p>
          <h1 className="page-title">WordPress speed, technical SEO and GA4 guides</h1>
          <p className="page-lede">
            Plain-English guides to faster WordPress sites, technical SEO and tracking that shows where your leads come from.
          </p>
        </div>
      </header>
      <section className="section">
        <div className="wrap">
          <ol className="post-list">
            {list.map((p) => (
              <li key={p.slug}>
                <article className="post-card">
                  <p className="post-meta">
                    <time dateTime={p.date}>{fmt(p.date)}</time> · {p.minutes} min read · {p.tags.join(", ")}
                  </p>
                  <h2>
                    <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
                  </h2>
                  <p>{p.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <AuditCta />
      <Footer />
    </>
  );
}
