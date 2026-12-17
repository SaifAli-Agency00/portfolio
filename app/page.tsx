import Link from "next/link";
import {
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
import HeroConsole from "@/components/HeroConsole";
import WorkIndex from "@/components/WorkIndex";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <span className="floor" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <ul className="hud" aria-label="Profile">
              <li>
                <span>Player</span>
                {site.name}
              </li>
              <li>
                <span>Class</span>
                {site.role}
              </li>
              <li>
                <span>Base</span>
                {site.location}
              </li>
            </ul>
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
              <Link className="btn btn-start" href="#work">
                <span className="btn-play" aria-hidden="true" />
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
            <div>
              <p className="kicker">01 / Missions</p>
              <h2 id="work-title">Selected work</h2>
            </div>
            <p>
              Client projects across healthcare, energy, real estate and e-commerce. Every client is
              anonymized.
            </p>
          </div>
          <WorkIndex items={caseStudies.filter((c) => c.kind !== "plugin")} />
        </div>
      </section>

      <section className="section section-soft" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">02 / Side quests</p>
              <h2 id="projects-title">Things I build for myself</h2>
            </div>
            <p>My own tools and plugins, built outside client work.</p>
          </div>
          <Projects items={projects} />
        </div>
      </section>

      <section className="section section-ink" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">03 / Abilities</p>
              <h2 id="services-title">What I can do for you</h2>
            </div>
            <p>From a new site to the tracking and speed work behind an existing one.</p>
          </div>
          <div className="services" data-reveal>
            {services.map((s, i) => (
              <article className="service glow" key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
                <p className="service-num">Ability {String(i + 1).padStart(2, "0")}</p>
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
            <p className="kicker">04 / Player profile</p>
            <h2 id="about-title">About me</h2>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="about-side" data-reveal>
            <img
              className="player-art"
              src="/art/player.svg"
              alt="Pixel-art avatar of Saif at his laptop"
              width={320}
              height={380}
              loading="lazy"
              decoding="async"
              data-tilt
            />
          <div className="about-list glow">
            <p className="kicker">Daily quests</p>
            <h3>What I do day to day</h3>
            <ul className="checks">
              {about.doing.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="exp-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">05 / Journey</p>
              <h2 id="exp-title">Experience</h2>
            </div>
          </div>
          <div className="timeline">
            <article className="timeline-item" data-reveal>
              <p className="timeline-when"><span>Level up</span>Now</p>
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
              <p className="timeline-when"><span>Side quest</span>Studying</p>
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
            <div>
              <p className="kicker">06 / Inventory</p>
              <h2 id="skills-title">Tools and skills</h2>
            </div>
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
