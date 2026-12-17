"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/content/site";
import CaseVisual from "./CaseVisual";

// The case study list. On wide screens, the visual for the row you point at
// or focus shows in the panel beside the list.
export default function WorkIndex({ items }: { items: CaseStudy[] }) {
  const [current, setCurrent] = useState(0);
  return (
    <div className="work">
      <ol className="work-list">
        {items.map((c, i) => (
          <li key={c.slug} data-reveal style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
            <Link
              href={`/work/${c.slug}`}
              className={"work-row" + (i === current ? " is-current" : "")}
              data-index={i}
              onMouseEnter={() => setCurrent(i)}
              onFocus={() => setCurrent(i)}
            >
              <span className="work-cat">{c.category}</span>
              <span className="work-title">{c.title}</span>
              <span className="work-meta">
                {[c.industry, c.platform].filter(Boolean).join(", ")}
              </span>
              <span className="work-inline" aria-hidden="true">
                <CaseVisual kind={c.kind} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-preview" aria-hidden="true">
        {items.map((c, i) => (
          <div className="work-preview-inner" key={c.slug} data-preview={i} hidden={i !== current}>
            <CaseVisual kind={c.kind} />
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
