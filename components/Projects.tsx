import Link from "next/link";
import type { Project } from "@/content/site";

// My own products. The artwork is drawn by scripts/generate-art.mjs.
export default function Projects({ items }: { items: Project[] }) {
  return (
    <div className="projects">
      {items.map((p, i) => (
        <article className="project glow" key={p.name} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
          <div className="project-art" data-tilt>
            <img src={p.art} alt="" width={640} height={400} loading="lazy" decoding="async" />
            <span className={`project-status is-${p.status.toLowerCase().replace(/\s+/g, "-")}`}>{p.status}</span>
          </div>
          <p className="service-num">Side quest {String(i + 1).padStart(2, "0")}</p>
          <h3>{p.name}</h3>
          <p className="project-tagline">{p.tagline}</p>
          <ul className="checks">
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <ul className="tags">
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.link &&
            (p.link.external ? (
              <a className="project-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                {p.link.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            ) : (
              <Link className="project-link" href={p.link.href}>
                {p.link.label}
                <span aria-hidden="true"> →</span>
              </Link>
            ))}
        </article>
      ))}
    </div>
  );
}
