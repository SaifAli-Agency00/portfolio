import Link from "next/link";
import type { CaseStudy } from "@/content/site";

// The case studies as a grid of cards. The artwork is drawn by scripts/generate-art.mjs.
export default function WorkIndex({ items }: { items: CaseStudy[] }) {
  return (
    <div className="work">
      <ol className="work-list">
        {items.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="work-row">
              <span className="work-inline">
                <img src={`/art/case-${c.kind}.svg`} alt="" width={640} height={400} loading="lazy" decoding="async" />
                {c.headline && <span className="work-proof">{c.headline}</span>}
              </span>
              <span className="work-cat">{c.category}</span>
              <span className="work-title">{c.title}</span>
              <span className="work-meta">{[c.industry, c.platform].filter(Boolean).join(", ")}</span>
              <span className="work-go">Read the case study</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
