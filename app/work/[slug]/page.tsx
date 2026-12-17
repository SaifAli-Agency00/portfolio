import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/content/site";
import Footer from "@/components/Footer";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.overview } : {};
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const c = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <article className="case">
        <header className="case-hero">
          <div className="wrap case-hero-grid">
            <div>
              <Link href={c.kind === "plugin" ? "/#projects" : "/#work"} className="back">
                {c.kind === "plugin" ? "All projects" : "All work"}
              </Link>
              <p className="case-cat">
                <b>{c.kind === "plugin" ? "Side quest" : `Mission ${String(index + 1).padStart(2, "0")}`}</b>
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
              </dl>
            </div>
            <div className="case-visual glow" data-tilt>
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
          <section className="case-block" data-reveal>
            <h2>The problem</h2>
            <ul className="dashes">
              {c.challenges.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="case-block" data-reveal>
            <h2>{c.solutionsHeading ?? "What I did"}</h2>
            <ul className="checks">
              {c.solutions.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          {c.results && (
            <section className="case-block case-wide" data-reveal>
              <p className="kicker">Score</p>
              <h2>Verified results</h2>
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
            </section>
          )}

          {c.events && (
            <section className="case-block case-wide" data-reveal>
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
            <section className="case-block case-wide" data-reveal>
              <h2>Metrics reviewed</h2>
              <ul className="tags">
                {c.reviewed.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="case-block case-wide case-outcome glow" data-reveal>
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

        <nav className="wrap next-case" aria-label="Next case study">
          <Link href={`/work/${next.slug}`}>
            <span>Next case study</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </article>
      <Footer />
    </>
  );
}
