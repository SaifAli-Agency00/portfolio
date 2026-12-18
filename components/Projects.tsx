import Link from "next/link";
import type { Project } from "@/content/site";

// My own products. The artwork is drawn by scripts/generate-art.mjs.
export default function Projects({ items }: { items: Project[] }) {
  return (
    <div className="projects">
      {items.map((p) => (
        <article className="project" key={p.name}>
          <img className="project-art" src={p.art} alt="" width={640} height={400} loading="lazy" decoding="async" />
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
