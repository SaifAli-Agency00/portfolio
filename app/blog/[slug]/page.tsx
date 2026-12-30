import type { Metadata } from "next";
import { midSentence } from "@/lib/text";
import Link from "next/link";
import { notFound } from "next/navigation";
import { coverOf, figSrc, getPost, ogOf, publishedPosts as posts, type Block } from "@/content/posts";
import PostThumbList from "@/components/PostThumbList";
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
      images: [{ url: ogOf(p.slug), width: 1200, height: 630, alt: p.coverAlt }],
    },
    twitter: { card: "summary_large_image", images: [ogOf(p.slug)] },
  };
}

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Body({ b, slug }: { b: Block; slug: string }) {
  if (typeof b === "string") return <p><Rich text={b} /></p>;
  if ("code" in b)
    return (
      <pre className="post-code">
        <code>{b.code}</code>
      </pre>
    );
  if ("fig" in b)
    return (
      <figure className="post-fig">
        <img src={figSrc(slug, b.fig, b.ext)} width={b.w} height={b.h} alt={b.alt} loading="lazy" decoding="async" />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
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
            image: `${site.url}${ogOf(p.slug)}`,
            author: { ...person },
            publisher: { "@id": person["@id"] },
            keywords: p.tags.join(", "),
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path: `/blog/${p.slug}` },
          ]),
          ...(p.faqs?.length
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                },
              ]
            : []),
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
        <div className="wrap post-wrap">
          <img
            className="post-cover"
            src={coverOf(p.slug)}
            width={1200}
            height={630}
            alt={p.coverAlt}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="wrap post-wrap post-body">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.blocks.map((b, i) => <Body b={b} slug={p.slug} key={i} />)}
            </section>
          ))}
          {p.faqs?.length ? (
            <section aria-labelledby="faq-title">
              <h2 id="faq-title">Questions</h2>
              <div className="faq">
                {p.faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}
          <p className="post-author">
            Written by <Link href="/#about">{site.name}</Link>, a web developer and technical SEO specialist in {site.location}.
            {service && (
              <>
                {" "}Want this done for you? See my <Link href={`/services/${service.slug}/`}>{midSentence(service.name)} service</Link>.
              </>
            )}
          </p>
        </div>
      </article>
      <AuditCta />
      <section className="section">
        <div className="wrap">
          <h2 className="more-title">More articles</h2>
          <PostThumbList list={others} />
        </div>
      </section>
      <Footer />
    </>
  );
}
