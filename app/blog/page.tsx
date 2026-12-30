import type { Metadata } from "next";
import Link from "next/link";
import { coverOf, publishedPosts as posts } from "@/content/posts";
import { site } from "@/content/site";
import { abs, breadcrumbs, person, share } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import AuditCta from "@/components/AuditCta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog: WordPress speed, technical SEO and GA4 tracking",
  description:
    "Practical articles on making WordPress sites faster, fixing technical SEO and tracking leads with GA4 and Google Tag Manager, by Saif Ali.",
  alternates: { canonical: "/blog/" },
  ...share({
    path: "/blog/",
    title: `Blog: WordPress speed, technical SEO and GA4 tracking | ${site.name}`,
    description:
      "Practical articles on making WordPress sites faster, fixing technical SEO and tracking leads with GA4 and Google Tag Manager, by Saif Ali.",
    image: "/og/blog.png",
    alt: "Saif Ali's blog: WordPress speed, technical SEO and GA4 tracking guides",
  }),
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
            {list.map((p, i) => (
              <li key={p.slug}>
                <article className="post-card post-card-img">
                  <Link href={`/blog/${p.slug}/`} className="post-thumb" tabIndex={-1} aria-hidden="true">
                    <img
                      src={coverOf(p.slug)}
                      width={1200}
                      height={630}
                      alt=""
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                      decoding="async"
                    />
                  </Link>
                  <div className="post-card-text">
                  <p className="post-meta">
                    <time dateTime={p.date}>{fmt(p.date)}</time> · {p.minutes} min read · {p.tags.join(", ")}
                  </p>
                  <h2>
                    <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
                  </h2>
                  <p>{p.description}</p>
                  </div>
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
