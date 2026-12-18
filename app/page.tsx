import type { Metadata } from "next";
import Link from "next/link";
import {
  auditPath,
  testimonials,
  about,
  caseStudies,
  education,
  experience,
  hero,
  platforms,
  projects,
  services,
  site,
  skills,
} from "@/content/site";
import WorkIndex from "@/components/WorkIndex";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import AuditCta from "@/components/AuditCta";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/content/posts";
import { abs, person } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          person,
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: abs("/"),
            name: site.name,
            description: "Portfolio and blog of Saif Ali, web developer and technical SEO specialist.",
            publisher: { "@id": person["@id"] },
            inLanguage: "en",
          },
          {
            "@type": "ProfilePage",
            url: abs("/"),
            mainEntity: { "@id": person["@id"] },
          },
        ]}
      />
      {/* Opening title card: the curtains part, the projector light comes up, the title fades in.
          The load time in the bottom bar is measured by public/fx.js. */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-screen" aria-hidden="true">
          <span className="beam" />
          <span className="frame-mark tl" />
          <span className="frame-mark tr" />
          <span className="frame-mark bl" />
          <span className="frame-mark br" />
        </div>
        <span className="curtain curtain-left" aria-hidden="true" />
        <span className="curtain curtain-right" aria-hidden="true" />

        <div className="hero-frame">
          <p className="hero-presents">{site.location} presents</p>
          <h1 className="hero-title" id="hero-title">
            {site.name}
            <span className="hero-role">{hero.h1Role}</span>
          </h1>
          <p className="hero-sub">
            {hero.lines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>
          <p className="hero-intro">{hero.intro}</p>
          <div className="actions">
            <Link className="btn" href="#work">
              See my work
            </Link>
            <Link className="btn btn-quiet" href={auditPath} data-cta="audit">
              Get a free audit
            </Link>
          </div>
        </div>

        <div className="hero-bar">
          <p className="hero-time" aria-live="polite">
            <span className="hero-time-label">This page loaded in</span>
            <span data-loadtime suppressHydrationWarning>
              a moment
            </span>
          </p>
          <a className="hero-scroll" href="#work">
            Scroll to the work
          </a>
        </div>
      </section>

      <section className="platforms" aria-label="Platforms and tools I work with">
        <p>
          <span className="platforms-lead">{hero.detail}</span>
          <span className="platforms-list">{platforms.join(", ")}.</span>
        </p>
      </section>

      <section className="section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="work-title">Selected work</h2>
            <p>
              Client projects across healthcare, energy, real estate and e-commerce. Every client is
              kept anonymous.
            </p>
          </header>
          <WorkIndex items={caseStudies.filter((c) => c.kind !== "plugin")} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section" id="kind-words" aria-labelledby="words-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="words-title">What clients say</h2>
            </header>
            <div className="quotes">
              {testimonials.map((t) => (
                <figure className="quote" key={t.quote}>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    {t.name}
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <AuditCta />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="projects-title">Things I build for myself</h2>
            <p>My own tools and plugins, made outside client work.</p>
          </header>
          <Projects items={projects} />
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="services-title">What I can do for you</h2>
            <p>From a new site to the tracking and speed work behind an existing one.</p>
          </header>
          <div className="services">
            {services.map((s) => (
              <article className="service" key={s.title}>
                <h3>{s.page ? <Link href={`/services/${s.page}/`}>{s.title}</Link> : s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {s.page && (
                  <p className="service-more">
                    <Link href={`/services/${s.page}/`}>More about {s.title.toLowerCase()}</Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap about">
          <div className="about-text">
            <h2 id="about-title">About me</h2>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <aside className="about-side">
            <figure className="still">
              <img
                src="/art/player.svg"
                alt="Illustration of Saif at his laptop"
                width={320}
                height={380}
                loading="lazy"
                decoding="async"
              />
              <figcaption>Saif, at work in Karachi</figcaption>
            </figure>
            <h3>What I do day to day</h3>
            <ul className="checks">
              {about.doing.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="exp-title">Experience</h2>
          </header>
          <div className="timeline">
            <article className="timeline-item">
              <p className="timeline-when">Now</p>
              <div>
                <h3>
                  {experience.title}
                  <span>{experience.where}</span>
                </h3>
                <p>{experience.summary}</p>
                <ul className="dashes">
                  {experience.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </article>
            <article className="timeline-item">
              <p className="timeline-when">Studying</p>
              <div>
                <h3>
                  {education.degree}
                  <span>{education.school}</span>
                </h3>
                <p>{education.note}</p>
                <p className="small">Academic projects: {education.projects.join(", ").toLowerCase()}.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="skills-title">Tools and skills</h2>
          </header>
          <dl className="skills">
            {skills.map((g) => (
              <div className="skill-group" key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="writing" aria-labelledby="writing-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="writing-title">From the blog</h2>
            <p>
              Guides on speed, SEO and tracking. <Link href="/blog/">All articles</Link>
            </p>
          </header>
          <ul className="post-list post-list-small">
            {posts.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
}
