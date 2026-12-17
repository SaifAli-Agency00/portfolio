import type { Kind } from "@/content/site";

// Simple drawn illustrations, one per kind of work. No client screenshots.
export default function CaseVisual({ kind }: { kind: Kind }) {
  return (
    <svg className={`visual visual-${kind}`} viewBox="0 0 240 150" aria-hidden="true">
      {kind === "build" && (
        <g>
          <rect className="v-frame" x="20" y="14" width="200" height="122" rx="6" />
          <rect className="v-fill" x="34" y="30" width="70" height="56" rx="3" />
          <rect className="v-line" x="114" y="32" width="90" height="8" rx="2" />
          <rect className="v-line" x="114" y="48" width="70" height="6" rx="2" />
          <rect className="v-line" x="114" y="60" width="78" height="6" rx="2" />
          <rect className="v-accent v-slide" x="114" y="74" width="54" height="14" rx="7" />
          <rect className="v-ink" x="20" y="112" width="200" height="24" rx="0" />
          <rect className="v-accent v-pulse" x="150" y="117" width="58" height="14" rx="7" />
        </g>
      )}
      {kind === "speed" && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect className="v-track" x="24" y={22 + i * 19} width="192" height="9" rx="2" />
              <rect
                className={i % 2 ? "v-ink v-grow" : "v-accent v-grow"}
                x={24 + i * 14}
                y={22 + i * 19}
                width={150 - i * 18}
                height="9"
                rx="2"
                style={{ animationDelay: `${i * 90}ms` }}
              />
            </g>
          ))}
        </g>
      )}
      {kind === "tracking" && (
        <g>
          <path className="v-wire" d="M54 75 L120 40 M54 75 L120 75 M54 75 L120 110 M120 40 L186 75 M120 75 L186 75 M120 110 L186 75" />
          <circle className="v-ink" cx="54" cy="75" r="14" />
          <circle className="v-fill" cx="120" cy="40" r="10" />
          <circle className="v-fill" cx="120" cy="75" r="10" />
          <circle className="v-fill" cx="120" cy="110" r="10" />
          <circle className="v-accent v-pulse" cx="186" cy="75" r="16" />
        </g>
      )}
      {kind === "store" && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} className="v-pop" style={{ animationDelay: `${i * 120}ms` }}>
              <rect className="v-frame" x={22 + i * 68} y="20" width="58" height="86" rx="5" />
              <rect className="v-fill" x={28 + i * 68} y="26" width="46" height="42" rx="3" />
              <rect className="v-line" x={28 + i * 68} y="76" width="36" height="6" rx="2" />
              <rect className={i === 1 ? "v-accent" : "v-ink"} x={28 + i * 68} y="88" width="46" height="11" rx="5" />
            </g>
          ))}
          <rect className="v-track" x="22" y="118" width="194" height="14" rx="7" />
        </g>
      )}
      {kind === "ux" && (
        <g>
          <rect className="v-frame" x="20" y="14" width="200" height="122" rx="6" />
          <circle className="v-heat v-pulse" cx="78" cy="56" r="30" />
          <circle className="v-heat2" cx="160" cy="96" r="22" />
          <circle className="v-heat2" cx="150" cy="40" r="12" />
          <path className="v-wire" d="M40 120 C 70 90, 90 110, 120 80 S 170 60, 200 30" />
        </g>
      )}
      {kind === "landing" && (
        <g>
          <rect className="v-frame" x="88" y="8" width="64" height="134" rx="10" />
          <rect className="v-ink" x="96" y="20" width="48" height="8" rx="2" />
          <rect className="v-fill" x="96" y="34" width="48" height="36" rx="3" />
          <rect className="v-line" x="96" y="76" width="40" height="6" rx="2" />
          <rect className="v-line" x="96" y="88" width="32" height="6" rx="2" />
          <rect className="v-accent v-slide" x="96" y="114" width="48" height="16" rx="8" />
          <rect className="v-track" x="26" y="40" width="44" height="70" rx="4" />
          <rect className="v-track" x="170" y="40" width="44" height="70" rx="4" />
        </g>
      )}
      {kind === "seo" && (
        <g>
          <path className="v-wire" d="M120 34 L64 76 M120 34 L120 76 M120 34 L176 76 M64 76 L40 118 M64 76 L88 118 M176 76 L200 118" />
          <rect className="v-ink" x="100" y="22" width="40" height="22" rx="4" />
          {[64, 120, 176].map((x) => (
            <rect key={x} className="v-fill" x={x - 18} y="66" width="36" height="20" rx="4" />
          ))}
          {[40, 88, 200].map((x) => (
            <rect key={x} className="v-accent v-pop" x={x - 14} y="110" width="28" height="16" rx="4" />
          ))}
        </g>
      )}
      {kind === "plugin" && (
        <g>
          <rect className="v-frame" x="30" y="26" width="120" height="98" rx="6" />
          <rect className="v-fill" x="42" y="40" width="44" height="34" rx="3" />
          <rect className="v-fill" x="94" y="40" width="44" height="34" rx="3" />
          <rect className="v-fill" x="42" y="80" width="44" height="34" rx="3" />
          <rect className="v-accent v-slide" x="94" y="80" width="44" height="34" rx="3" />
          <path className="v-wire" d="M150 75 L176 75" />
          <rect className="v-ink" x="176" y="58" width="36" height="34" rx="6" />
          <path className="v-arrow" d="M186 75 L202 75 M196 69 L202 75 L196 81" />
        </g>
      )}
    </svg>
  );
}
