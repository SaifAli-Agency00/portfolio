import type { Metadata } from "next";
import { midSentence } from "@/lib/text";
import Link from "next/link";
import { notFound } from "next/navigation";
import { auditPath, caseStudies } from "@/content/site";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import AuditCta from "@/components/AuditCta";
import BeforeAfter from "@/components/BeforeAfter";
import { breadcrumbs, person, abs, share } from "@/lib/seo";
import { getServicePage, serviceForKind } from "@/content/servicePages";
import { isPublishedSlug } from "@/content/posts";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  const path = `/work/${c.slug}/`;
  return {
    title: c.title,
    description: c.seoDescription ?? c.overview,
    alternates: { canonical: path },
    ...share({
      type: "article",
      path,
      title: c.title,
      description: c.seoDescription ?? c.overview,
      image: `/og/work-${c.slug}.png`,
      alt: `${c.kind === "plugin" ? "WordPress plugin" : "Case study"}: ${c.title}`,
    }),
  };
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const c = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const service = getServicePage(serviceForKind[c.kind]);
  // Guides that aren't out yet (scheduled posts) stay hidden until their day.
  const related = (c.related ?? []).filter((r) => {
    const slug = /^\/blog\/([^/#?]+)/.exec(r.href)?.[1];
    return !slug || isPublishedSlug(slug);
  });

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            name: c.title,
            description: c.overview,
            url: abs(`/work/${c.slug}`),
            author: { "@id": person["@id"] },
            creator: { ...person },
            about: c.category,
            keywords: c.tools.join(", "),
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: c.kind === "plugin" ? "Projects" : "Work", path: "/" },
            { name: c.title, path: `/work/${c.slug}` },
          ]),
        ]}
      />
      <article className="case">
        <header className="case-hero">
          <div className="wrap case-hero-grid">
            <div>
              <Link href={c.kind === "plugin" ? "/#projects" : "/#work"} className="back">
                {c.kind === "plugin" ? "All projects" : "All work"}
              </Link>
              <p className="case-cat">
                <b>{c.kind === "plugin" ? "My own plugin" : "Client project"}</b>
                {c.category}
              </p>
              <h1 className="case-title">{c.title}</h1>
              <p className="case-lede">{c.overview}</p>
              <dl className="facts">
                {c.industry && (
                  <div>
                    <dt>Industry</dt>
                    <dd>{c.industry}</dd>
                  </div>
                )}
                {c.platform && (
                  <div>
                    <dt>Platform</dt>
                    <dd>{c.platform}</dd>
                  </div>
                )}
                <div>
                  <dt>Tools</dt>
                  <dd>{c.tools.join(", ")}</dd>
                </div>
                {c.duration && (
                  <div>
                    <dt>Time taken</dt>
                    <dd>{c.duration}</dd>
                  </div>
                )}
              </dl>
              {c.kind !== "plugin" && (
                // "Start a similar project": the free audit, plus the written quote for speed work.
                // The id gives the clicks cta_location "similar_project" in GA4 (public/track.js).
                <aside className="case-start" id="similar-project" aria-label="Start a similar project">
                  <Link className="btn" href={auditPath} data-cta="audit">
                    Start a similar project
                  </Link>
                  {c.kind === "speed" && (
                    <Link className="btn btn-quiet" href="/services/wordpress-speed-optimization/#quote" data-cta="quote">
                      Get a written quote
                    </Link>
                  )}
                </aside>
              )}
            </div>
            <div className="case-visual">
              <img
                src={`/art/case-${c.kind}.svg`}
                alt=""
                width={640}
                height={400}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </header>

        <div className="wrap case-body">
          <section className="case-block">
            <h2>The problem</h2>
            <ul className="dashes">
              {c.challenges.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h2>{c.solutionsHeading ?? "What I did"}</h2>
            <ul className="checks">
              {c.solutions.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          {c.results && (
            <section className="case-block case-wide">
              <h2>Verified results</h2>
              <BeforeAfter results={c.results} />
              <div className="results">
                {c.results.map((r) => {
                  const max = Math.max(r.beforeValue, r.afterValue);
                  return (
                    <div className="result" key={r.metric}>
                      <p className="result-name">
                        {r.metric}
                        <span>{r.lowerIsBetter ? "Lower is better" : "Higher is better"}</span>
                      </p>
                      <div className="result-bars">
                        <div className="bar bar-before" style={{ ["--w" as string]: `${(r.beforeValue / max) * 100}%` }}>
                          <span>Before {r.before}</span>
                        </div>
                        <div className="bar bar-after" style={{ ["--w" as string]: `${(r.afterValue / max) * 100}%` }}>
                          <span>After {r.after}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {c.resultsNote && <p className="results-note">{c.resultsNote}</p>}
            </section>
          )}

          {c.screenshots && c.screenshots.length > 0 && (
            <section className="case-block case-wide">
              <h2>Before and after</h2>
              <div className="proof">
                {c.screenshots.map((s) => (
                  <figure className="proof-pair" key={s.before}>
                    <div>
                      <img src={s.before} alt={`Before: ${s.caption}`} loading="lazy" decoding="async" />
                      <span>Before</span>
                    </div>
                    <div>
                      <img src={s.after} alt={`After: ${s.caption}`} loading="lazy" decoding="async" />
                      <span>After</span>
                    </div>
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {c.events && (
            <section className="case-block case-wide">
              <h2>Events tracked</h2>
              <ul className="events">
                {c.events.map((e) => (
                  <li key={e}>
                    <code>{e}</code>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {c.reviewed && (
            <section className="case-block case-wide">
              <h2>Metrics reviewed</h2>
              <ul className="tags">
                {c.reviewed.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="case-block case-wide case-outcome">
            <h2>Outcome</h2>
            <p>{c.outcome}</p>
            <h3>My role</h3>
            <ul className="tags">
              {c.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        </div>

        {related.length > 0 && (
          <div className="wrap case-related">
            <h2>Related</h2>
            <ul className="post-list post-list-small">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>{r.text}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {service && (
          <p className="wrap case-service">
            Need this on your site? See my <Link href={`/services/${service.slug}/`}>{midSentence(service.name)} service</Link>.
          </p>
        )}
        <nav className="wrap next-case" aria-label="Next case study">
          <Link href={`/work/${next.slug}`}>
            <span>Next case study</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </article>
      <AuditCta title="Want results like this on your own website?" />
      <Footer />
    </>
  );
}
