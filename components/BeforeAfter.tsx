"use client";

import { useId, useState } from "react";

type Result = { metric: string; before: string; after: string; beforeValue: number; afterValue: number; lowerIsBetter: boolean };

// Before and after, one on top of the other, with a handle to drag between them.
// The numbers are the case study's own measured results, drawn as a PageSpeed-style
// panel (not a screenshot). The slider is a normal range input, so it works with the
// keyboard and screen readers; without JavaScript it rests in the middle.
function Panel({ results, side }: { results: Result[]; side: "before" | "after" }) {
  return (
    <div className={`ba-panel is-${side}`}>
      <p className="ba-tag">{side === "before" ? "Before" : "After"}</p>
      <ul className="ba-metrics">
        {results.map((r) => {
          const value = side === "before" ? r.before : r.after;
          const n = side === "before" ? r.beforeValue : r.afterValue;
          const score = /score/i.test(r.metric) && n <= 100;
          // Scores get PageSpeed's own colours; times and counts stay neutral.
          const tone = score ? (n >= 90 ? "good" : n >= 50 ? "ok" : "poor") : side;
          return (
            <li key={r.metric} className={`ba-metric tone-${tone}${score ? " is-score" : ""}`}>
              {score ? (
                <span className="ba-gauge" style={{ ["--v" as string]: n }}>
                  <b>{value}</b>
                </span>
              ) : (
                <b className="ba-value">{value}</b>
              )}
              <span className="ba-name">{r.metric}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function BeforeAfter({ results }: { results: Result[] }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className="ba" style={{ ["--pos" as string]: `${pos}%` }}>
      <div className="ba-frame">
        <Panel results={results} side="before" />
        <Panel results={results} side="after" />
        <span className="ba-handle" aria-hidden="true" />
        <input
          id={id}
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          aria-valuetext={pos < 34 ? "Showing mostly after" : pos > 66 ? "Showing mostly before" : "Half before, half after"}
        />
      </div>
      <figcaption>Drag the handle, or use the arrow keys, to compare before and after.</figcaption>
    </figure>
  );
}
