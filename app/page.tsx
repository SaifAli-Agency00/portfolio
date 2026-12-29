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
  priceNote,
  proofStats,
  heroScores,
  heroProof,
  perfpilotUrl,
} from "@/content/site";

// Icons that float around the photo: speed, search, analytics, code, plugins, Core Web Vitals.
const heroIcons = [
  { name: "speed", label: "Speed", paths: ["M4 16a8 8 0 1 1 16 0", "M12 16l4-5", "M12 16h.01"] },
  { name: "seo", label: "SEO", paths: ["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z", "M20 20l-4-4"] },
  { name: "ga4", label: "GA4", paths: ["M5 20V12", "M12 20V7", "M19 20V4"] },
  { name: "code", label: "Code", paths: ["M8 7l-5 5 5 5", "M16 7l5 5-5 5", "M13.5 5l-3 14"] },
  { name: "plugin", label: "Plugins", paths: ["M9 3v5", "M15 3v5", "M6 8h12v4a6 6 0 0 1-12 0z", "M12 18v3"] },
  { name: "cwv", label: "CWV", paths: ["M3 12h4l2-6 4 12 2-6h6"] },
];
import WorkIndex from "@/components/WorkIndex";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import AuditCta from "@/components/AuditCta";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/content/posts";
import PostThumbList from "@/components/PostThumbList";
import HeroScene from "@/components/HeroScene";
import HeroFx from "@/components/HeroFx";
import SpeedTestBox from "@/components/SpeedTestBox";
import { abs, person, share } from "@/lib/seo";

const homeDescription =
  "Freelance WordPress developer and technical SEO specialist in Karachi. Website speed optimization, technical SEO audits and GA4 setup, with a free website audit.";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Freelance WordPress Developer & Technical SEO Specialist` },
  description: homeDescription,
  alternates: { canonical: "/" },
  ...share({
    path: "/",
    title: `${site.name} | Freelance WordPress Developer & Technical SEO Specialist`,
    description: homeDescription,
    image: "/og.png",
    alt: "Saif Ali, freelance WordPress developer and technical SEO specialist",
  }),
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
            description: "Portfolio and blog of Saif Ali, freelance WordPress developer and technical SEO specialist in Karachi.",
            publisher: { "@id": person["@id"] },
            inLanguage: "en",
          },
          {
            "@type": "ProfessionalService",
            "@id": `${site.url}/#service`,
            name: `${site.name}, WordPress development and technical SEO`,
            url: abs("/"),
            image: `${site.url}/og.png`,
            email: site.email,
            founder: { "@id": person["@id"] },
            address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
            areaServed: ["Karachi", "Pakistan", "Worldwide"],
            knowsAbout: ["Website speed optimization", "Technical SEO", "Technical SEO audit", "Google Analytics 4 setup", "Google Tag Manager setup", "WordPress development"],
          },
          {
            "@type": "ProfilePage",
            url: abs("/"),
            mainEntity: { "@id": person["@id"] },
          },
        ]}
      />
      {/* Opening: what I fix on the left; my photo on a 3D speed ring on the right.
          The 3D ring (components/HeroScene) loads only after the page, and only on strong
          desktop computers. Everyone else sees the same picture drawn in CSS.
          The load time in the chip is measured by public/fx.js. */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-spot" aria-hidden="true" />
        <HeroFx />
        <div className="wrap hero-grid">
          <div className="hero-frame">
            <h1 className="hero-title" id="hero-title">
              <span className="hero-role">{hero.h1Main}</span>{" "}
              <span className="hero-name">by {site.name}</span>
            </h1>
            <p className="hero-lead">
              {hero.lead}{" "}
              <span className="hero-lead-more">
                Based in <Link href="/services/seo-expert-karachi/">Karachi</Link>, I work with clients worldwide.{" "}
                {hero.leadNext}
              </span>
            </p>
            <div className="actions">
              <Link className="btn" href={auditPath} data-cta="audit">
                Request a free review
              </Link>
              <a className="btn btn-quiet" href={perfpilotUrl("hero")} target="_blank" rel="noopener" data-cta="speed-test">
                Run a free speed test
              </a>
            </div>
          </div>

          <div className="stage">
            <div className="stage-disc" aria-hidden="true" />
            <div className="stage-orbit" aria-hidden="true" />
            <HeroScene />
            {/* Floating tool icons around the photo. Drawn here, no image files. */}
            <ul className="stage-icons" aria-hidden="true">
              {heroIcons.map((ic) => (
                <li key={ic.name} className={`stage-icon is-${ic.name}`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {ic.paths.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                  <span>{ic.label}</span>
                </li>
              ))}
            </ul>
            <img
              className="stage-photo"
              src="/me/saif-720.webp"
              srcSet="/me/saif-420.webp 420w, /me/saif-720.webp 720w"
              sizes="(max-width: 960px) 300px, 420px"
              width={720}
              height={860}
              alt={`${site.name}, freelance WordPress developer and technical SEO specialist in Karachi`}
              fetchPriority="high"
              decoding="async"
            />
            <p className="chip chip-score">
              <b>{heroScores.performance}</b> PageSpeed
            </p>
            <p className="chip chip-time" aria-live="polite">
              <span className="hero-time-label">This site loaded in </span>
              <span data-loadtime suppressHydrationWarning>
                a moment
              </span>
            </p>
            <p className="chip chip-seo">
              <b>{heroScores.seo}</b> SEO
            </p>
            <p className="stage-note">{heroScores.note}</p>
          </div>
        </div>
      </section>

      {/* The strongest case study, right under the hero: two numbers, one change, the proof. */}
      <section className="hero-proof" aria-labelledby="hero-proof-title">
        <div className="wrap">
          <Link className="hero-proof-card" href={`/work/${heroProof.slug}/`}>
            <p className="kicker" id="hero-proof-title">{heroProof.label}</p>
            <ul>
              {heroProof.stats.map((st) => (
                <li key={st.label}>
                  <b>{st.value}</b>
                  <span>{st.label}</span>
                </li>
              ))}
            </ul>
            <p className="hero-proof-change">
              {heroProof.change} <span className="hero-proof-link">Read the case study</span>
            </p>
          </Link>
        </div>
      </section>

      <section className="platforms" aria-label="Platforms and tools I work with">
        <div className="wrap platforms-inner">
          <p className="platforms-lead">{hero.detail}</p>
          <div className="marquee">
            <ul className="platforms-list">
              {platforms.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="platforms-list" aria-hidden="true">
              {platforms.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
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
          <div className="proof-strip">
            <h3 id="proof-title">Measured results from client sites</h3>
            <ul>
              {proofStats.map((p) => (
                <li key={p.label}>
                  <Link href={`/work/${p.slug}`}>
                    <b>{p.value}</b>
                    <span>{p.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p>Google PageSpeed Insights, before and after my work, December 2026. Client names are kept private.</p>
          </div>
        </div>
      </section>

      {/* "How fast is your website?": runs PerfPilot, my own free speed test, on the visitor's page. */}
      <section className="speed-box" id="speed-test" aria-labelledby="speed-test-title">
        <div className="wrap">
          <div className="speed-box-inner">
          <div className="speed-box-text">
            <p className="kicker">Free speed test</p>
            <h2 id="speed-test-title">How fast is your website?</h2>
            <p>
              Test any page with PerfPilot, a free speed tool I built. It runs Google&apos;s Lighthouse test and
              explains, in plain words, what slows the page down and what to fix first.
            </p>
          </div>
            <SpeedTestBox />
          </div>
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
            <p>From a new site to the tracking and speed work behind an existing one. {priceNote}</p>
          </header>
          <div className="services">
            {services.map((s) => (
              <article className="service" key={s.title}>
                <h3>{s.page ? <Link href={`/services/${s.page}/`}>{s.title}</Link> : s.title}</h3>
                <p>{s.text}</p>
                {s.from && (
                  <p className="service-price">
                    Starting from <b>{s.from}</b>
                  </p>
                )}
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
          <PostThumbList list={posts.slice(0, 4)} />
        </div>
      </section>

      <Footer />
    </>
  );
}
