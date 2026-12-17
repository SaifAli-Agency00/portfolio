import Link from "next/link";
import {
  about,
  caseStudies,
  education,
  experience,
  hero,
  platforms,
  services,
  site,
  skills,
} from "@/content/site";
import HeroConsole from "@/components/HeroConsole";
import WorkIndex from "@/components/WorkIndex";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-role">
              {site.name}, {site.role}
            </p>
            <h1 className="hero-title">
              {hero.lines.map((line, i) => (
                <span className="line" key={line}>
                  <span style={{ animationDelay: `${150 + i * 140}ms` }}>{line}</span>
                </span>
              ))}
            </h1>
            <p className="hero-intro">{hero.intro}</p>
            <p className="hero-detail">{hero.detail}</p>
            <div className="actions">
              <Link className="btn" href="#work">
                View my projects
              </Link>
              <a className="btn btn-ghost" href={site.calendly} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <HeroConsole />
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Platforms and tools I work with">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {platforms.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 id="work-title">Selected work</h2>
            <p>
              Client projects across healthcare, energy, real estate and e-commerce, plus my own plugin.
              Every client is anonymized.
            </p>
          </div>
          <WorkIndex items={caseStudies} />
        </div>
      </section>

      <section className="section section-ink" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 id="services-title">What I can do for you</h2>
            <p>From a new site to the tracking and speed work behind an existing one.</p>
          </div>
          <div className="services" data-reveal>
            {services.map((s, i) => (
              <article className="service" key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap about">
          <div className="about-text" data-reveal>
            <h2 id="about-title">About me</h2>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="about-list" data-reveal>
            <h3>What I do day to day</h3>
            <ul className="checks">
              {about.doing.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="exp-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 id="exp-title">Experience</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item" data-reveal>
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
            <article className="timeline-item" data-reveal>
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
          <div className="section-head" data-reveal>
            <h2 id="skills-title">Tools and skills</h2>
          </div>
          <dl className="skills">
            {skills.map((g) => (
              <div className="skill-group" key={g.group} data-reveal>
                <dt>{g.group}</dt>
                <dd>
                  <ul className="tags">
                    {g.items.map((it, i) => (
                      <li key={it} style={{ transitionDelay: `${i * 35}ms` }}>
                        {it}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Footer />
    </>
  );
}
