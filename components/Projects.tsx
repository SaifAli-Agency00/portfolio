import Link from "next/link";
import type { Project } from "@/content/site";

// My own products, each in a browser frame. PerfPilot shows real screenshots of the live
// tool (the second one slides in on hover); the plugins show drawn art from
// scripts/generate-art.mjs, labelled as an illustration.
export default function Projects({ items }: { items: Project[] }) {
  return (
    <div className="projects">
      {items.map((p) => (
        <article className="project" key={p.name}>
          <div className={`project-art mockup${p.shots && p.shots.length > 1 ? " has-shots" : ""}`}>
            <div className="mockup-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{p.host}</span>
            </div>
            <div className="mockup-screen">
              {p.shots ? (
                p.shots.map((s, i) => (
                  <img
                    key={s.src}
                    className={i === 0 ? "shot shot-1" : "shot shot-2"}
                    src={`${s.src}-640.webp`}
                    srcSet={`${s.src}-640.webp 640w, ${s.src}-960.webp 960w`}
                    sizes="(max-width: 680px) 92vw, 380px"
                    alt={s.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                ))
              ) : (
                <>
                  <img src={p.art} alt="" width={640} height={400} loading="lazy" decoding="async" />
                  <span className="mockup-label">Illustration</span>
                </>
              )}
            </div>
          </div>
          <p className={`project-status is-${p.status.toLowerCase().replace(/\s+/g, "-")}`}>{p.status}</p>
          <h3>{p.name}</h3>
          <p className="project-tagline">{p.tagline}</p>
          <ul className="checks">
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p className="project-stack">Built with {p.stack.join(", ")}</p>
          {p.link &&
            (p.link.external ? (
              <a className="project-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                {p.link.label}
              </a>
            ) : (
              <Link className="project-link" href={p.link.href}>
                {p.link.label}
              </Link>
            ))}
        </article>
      ))}
    </div>
  );
}
