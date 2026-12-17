import Link from "next/link";
import type { CaseStudy } from "@/content/site";

// The case study list. On wide screens, the visual for the row you point at or focus
// shows in the panel beside it (public/fx.js switches the panel).
export default function WorkIndex({ items }: { items: CaseStudy[] }) {
  return (
    <div className="work">
      <ol className="work-list">
        {items.map((c, i) => (
          <li key={c.slug} data-reveal style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
            <Link href={`/work/${c.slug}`} className={"work-row" + (i === 0 ? " is-current" : "")} data-index={i}>
              <span className="work-cat">
                <b>Stage {String(i + 1).padStart(2, "0")}</b>
                {c.category}
              </span>
              <span className="work-title">{c.title}</span>
              <span className="work-meta">{[c.industry, c.platform].filter(Boolean).join(", ")}</span>
              <span className="work-inline" aria-hidden="true">
                <img src={`/art/case-${c.kind}.svg`} alt="" width={640} height={400} loading="lazy" decoding="async" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-preview glow" data-tilt aria-hidden="true">
        {items.map((c, i) => (
          <div className="work-preview-inner" key={c.slug} data-preview={i} hidden={i !== 0}>
            <img
              className="work-art"
              src={`/art/case-${c.kind}.svg`}
              alt=""
              width={640}
              height={400}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <p className="work-preview-cat">{c.category}</p>
            <p className="work-preview-text">{c.overview}</p>
            <ul className="tags">
              {c.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
