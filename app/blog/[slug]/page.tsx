import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, type Block } from "@/content/posts";
import { site } from "@/content/site";
import { abs, breadcrumbs, person } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { servicePages } from "@/content/servicePages";
import Rich from "@/components/Rich";
import AuditCta from "@/components/AuditCta";
import Footer from "@/components/Footer";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const path = `/blog/${p.slug}/`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: p.title,
      description: p.description,
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      authors: [site.name],
    },
  };
}

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Body({ b }: { b: Block }) {
  if (typeof b === "string") return <p><Rich text={b} /></p>;
  if ("ul" in b) return <ul className="checks">{b.ul.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>;
  if ("ol" in b) return <ol className="steps">{b.ol.map((x) => <li key={x}><Rich text={x} /></li>)}</ol>;
  return <p className="tip"><Rich text={b.tip} /></p>;
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const service = servicePages.find((sp) => sp.posts[0] === p.slug) ?? servicePages.find((sp) => sp.posts.includes(p.slug));

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            mainEntityOfPage: abs(`/blog/${p.slug}`),
            url: abs(`/blog/${p.slug}`),
            image: `${site.url}/og.png`,
            author: { ...person },
            publisher: { "@id": person["@id"] },
            keywords: p.tags.join(", "),
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path: `/blog/${p.slug}` },
          ]),
        ]}
      />
      <article className="post">
        <header className="page-hero">
          <div className="wrap post-wrap">
            <Link href="/blog/" className="back">All articles</Link>
            <p className="post-meta">
              <time dateTime={p.date}>{fmt(p.date)}</time> · {p.minutes} min read · By {site.name}
            </p>
            <h1 className="page-title post-title">{p.title}</h1>
            {p.intro.map((t) => (
              <p className="page-lede" key={t}><Rich text={t} /></p>
            ))}
          </div>
        </header>
        <div className="wrap post-wrap post-body">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.blocks.map((b, i) => <Body b={b} key={i} />)}
            </section>
          ))}
          <p className="post-author">
            Written by <Link href="/#about">{site.name}</Link>, a web developer and technical SEO specialist in {site.location}.
            {service && (
              <>
                {" "}Want this done for you? See my <Link href={`/services/${service.slug}/`}>{service.name.toLowerCase()} service</Link>.
              </>
            )}
          </p>
        </div>
      </article>
      <AuditCta />
      <section className="section">
        <div className="wrap">
          <h2 className="more-title">More articles</h2>
          <ul className="post-list post-list-small">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/blog/${o.slug}/`}>{o.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}
