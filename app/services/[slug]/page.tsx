import type { Metadata } from "next";
import { midSentence } from "@/lib/text";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages, getServicePage } from "@/content/servicePages";
import { caseStudies, site, auditPath, services, priceNote, speedPackages, perfpilotUrl } from "@/content/site";
import QuoteForm from "@/components/QuoteForm";
import { publishedPosts as posts } from "@/content/posts";
import { abs, breadcrumbs, person, share } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import AuditCta from "@/components/AuditCta";
import Footer from "@/components/Footer";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  const path = `/services/${s.slug}/`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    ...share({ path, title: `${s.title} | ${site.name}`, description: s.description, image: `/og/service-${s.slug}.png`, alt: `${s.title}, by ${site.name}` }),
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();
  const work = s.work.map((w) => caseStudies.find((c) => c.slug === w)).filter((c) => c !== undefined);
  const reading = s.posts.map((p) => posts.find((x) => x.slug === p)).filter((p) => p !== undefined);
  const others = servicePages.filter((x) => x.slug !== s.slug);
  const path = `/services/${s.slug}`;
  // The speed page shows the two fixed-price packages and the written quote form.
  const isSpeed = s.slug === "wordpress-speed-optimization";
  const fromPrice = services.find((x) => x.page === s.slug)?.from;

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": abs(path) + "#service",
            name: s.name,
            serviceType: s.name,
            description: s.description,
            url: abs(path),
            provider: { "@id": person["@id"] },
            areaServed: s.slug === "seo-expert-karachi" ? ["Karachi", "Pakistan", "Worldwide"] : "Worldwide",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: s.name,
              itemListElement: isSpeed
                ? speedPackages.map((p) => ({
                    "@type": "Offer",
                    name: p.name,
                    description: p.text,
                    price: String(p.amount),
                    priceCurrency: "USD",
                    url: abs(path) + "#pricing",
                    itemOffered: { "@type": "Service", name: `${p.name}: ${p.scope.toLowerCase()}` },
                  }))
                : s.included.map((i) => ({
                    "@type": "Offer",
                    itemOffered: { "@type": "Service", name: i.title, description: i.text },
                  })),
            },
            // Same starting price as the page shows ("Starting from $199"), so the two can't drift apart.
            ...(!isSpeed && fromPrice
              ? {
                  offers: {
                    "@type": "Offer",
                    url: abs(path),
                    priceSpecification: { "@type": "PriceSpecification", minPrice: fromPrice.replace(/[^0-9.]/g, ""), priceCurrency: "USD" },
                  },
                }
              : {}),
          },
          {
            "@type": "FAQPage",
            mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Services", path: "/#services" },
            { name: s.name, path },
          ]),
        ]}
      />
      <header className="page-hero">
        <div className="wrap">
          <Link href="/#services" className="back">All services</Link>
          <p className="kicker">Service</p>
          <h1 className="page-title">{s.h1}</h1>
          <p className="page-lede">{s.lede}</p>
          {isSpeed ? (
            <p className="page-price">
              <span className="page-price-line">
                One page from <b>$79</b>. Up to 10 key pages or templates for <b>$199</b>.
              </span>
              <span>
                Custom work quoted after review. <a href="#quote">Prefer a written quote?</a>
              </span>
            </p>
          ) : (() => {
            const from = fromPrice;
            return from ? (
              <p className="page-price">
                Starting from <b>{from}</b>
                <span>{priceNote}</span>
              </p>
            ) : null;
          })()}
          <div className="actions">
            <Link className="btn" href={auditPath} data-cta="audit">Book a free audit</Link>
            <a className="btn btn-quiet" href="#included">What&apos;s included</a>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="signs-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="signs-title">When you need this</h2>
          </header>
          <ul className="dashes service-signs">
            {s.signs.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="included" aria-labelledby="included-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="included-title">What&apos;s included</h2>
          </header>
          <div className="services">
            {s.included.map((i) => (
              <article className="service" key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {isSpeed && (
        <section className="section" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="pricing-title">Prices</h2>
              <p>Fixed prices in US dollars, the same as on PerfPilot. Custom work is quoted after I review your site.</p>
            </header>
            <div className="services packages">
              {speedPackages.map((p) => (
                <article className="service package" key={p.id}>
                  <p className="package-scope">{p.scope}</p>
                  <h3>{p.name}</h3>
                  <p className="package-price">
                    <b>{p.price}</b> one-off
                  </p>
                  <p>{p.text}</p>
                  <p className="service-more">
                    <a href="#quote" data-package={p.id}>Get a written quote</a>
                  </p>
                </article>
              ))}
              <article className="service package">
                <p className="package-scope">Bigger sites and custom work</p>
                <h3>Custom</h3>
                <p className="package-price">
                  <b>Quoted</b> after review
                </p>
                <p>More than 10 templates, a store with many apps, or speed work mixed with other fixes. I look first, then send a fixed quote.</p>
                <p className="service-more">
                  <a href="#quote" data-package="not-sure">Ask for a quote</a>
                </p>
              </article>
            </div>
            <p className="packages-test">
              Want to see what slows your page down first?{" "}
              <a href={perfpilotUrl("speed-service", "/speed-test/wordpress")} target="_blank" rel="noopener">
                Test your WordPress site on mobile
              </a>{" "}
              with PerfPilot, my free speed test.
            </p>
          </div>
        </section>
      )}

      {isSpeed && (
        <section className="section quote-section" id="quote" aria-labelledby="quote-title">
          <div className="wrap quote-grid">
            <header className="section-head">
              <h2 id="quote-title">Prefer a written quote?</h2>
              <p>Send me the page and I&apos;ll reply by email with the scope and price I recommend. No call needed.</p>
            </header>
            <QuoteForm />
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="how-title">How it works</h2>
            <p>Platforms I work with: {s.platforms.join(", ")}.</p>
          </header>
          <ol className="how">
            {s.process.map((p, i) => (
              <li key={p.title}>
                <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {(work.length > 0 || reading.length > 0) && (
        <section className="section" aria-labelledby="related-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="related-title">Related work and guides</h2>
            </header>
            <ul className="post-list post-list-small">
              {work.map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}/`}>Case study: {c.title}</Link>
                </li>
              ))}
              {reading.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`}>Guide: {p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="faq-title">Questions</h2>
          </header>
          <div className="faq">
            {s.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AuditCta title={`Not sure where to start with ${midSentence(s.name)}?`} />

      <section className="section">
        <div className="wrap">
          <h2 className="more-title">Other services</h2>
          <ul className="post-list post-list-small">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}/`}>{o.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}
