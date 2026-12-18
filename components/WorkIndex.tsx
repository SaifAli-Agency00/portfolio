import Link from "next/link";
import type { CaseStudy } from "@/content/site";

// The case study list. On wide screens, the artwork for the row you point at or focus
// shows in the frame beside it (public/fx.js switches the frame).
export default function WorkIndex({ items }: { items: CaseStudy[] }) {
  return (
    <div className="work">
      <ol className="work-list">
        {items.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className={"work-row" + (i === 0 ? " is-current" : "")} data-index={i}>
              <span className="work-title">{c.title}</span>
              <span className="work-meta">{[c.category, c.industry, c.platform].filter(Boolean).join(", ")}</span>
              <span className="work-inline" aria-hidden="true">
                <img src={`/art/case-${c.kind}.svg`} alt="" width={640} height={400} loading="lazy" decoding="async" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-preview" aria-hidden="true">
        {items.map((c, i) => (
          <figure className="work-preview-inner" key={c.slug} data-preview={i} hidden={i !== 0}>
            <img
              src={`/art/case-${c.kind}.svg`}
              alt=""
              width={640}
              height={400}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <figcaption>{c.overview}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
