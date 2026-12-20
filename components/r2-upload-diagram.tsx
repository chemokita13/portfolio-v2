import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

type Diagram = Extract<
  Dictionary["experience"]["items"][number],
  { diagram: unknown }
>["diagram"];

type Props = {
  locale: Locale;
  diagram: NonNullable<Diagram>;
  ariaLabel: string;
};

export function R2UploadDiagram({ diagram, ariaLabel }: Props) {
  return (
    <figure className="r2-figure">
      <div className="r2-figure-head">
        <p className="meta r2-figure-label">{diagram.title}</p>
      </div>
      <div className="r2-diagram-wrap">
        <svg
          className="r2-diagram"
          viewBox="0 0 360 430"
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id="r2-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" className="r2-arrow-fill" />
            </marker>
            <marker
              id="r2-arrow-muted"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" className="r2-arrow-fill-muted" />
            </marker>
          </defs>

          <g>
            <rect x="18" y="28" width="94" height="64" rx="2" className="r2-node" />
            <text x="65" y="56" textAnchor="middle" className="r2-node-label">
              {diagram.browser}
            </text>
            <text x="65" y="74" textAnchor="middle" className="r2-node-sub">
              {diagram.browserSub}
            </text>
          </g>

          <g>
            <rect x="133" y="28" width="94" height="64" rx="2" className="r2-node" />
            <text x="180" y="56" textAnchor="middle" className="r2-node-label">
              {diagram.api}
            </text>
            <text x="180" y="74" textAnchor="middle" className="r2-node-sub">
              {diagram.apiSub}
            </text>
          </g>

          <g>
            <rect x="248" y="28" width="94" height="64" rx="2" className="r2-node r2-node-accent" />
            <text x="295" y="56" textAnchor="middle" className="r2-node-label">
              {diagram.storage}
            </text>
            <text x="295" y="74" textAnchor="middle" className="r2-node-sub">
              {diagram.storageSub}
            </text>
          </g>

          <text x="18" y="136" className="r2-section-label">
            {diagram.direct}
          </text>
          <line x1="18" y1="144" x2="342" y2="144" className="r2-divider" />

          <line x1="70" y1="164" x2="175" y2="164" className="r2-line" markerEnd="url(#r2-arrow)" />
          <text x="122" y="156" textAnchor="middle" className="r2-step">
            {diagram.step1}
          </text>

          <line x1="175" y1="198" x2="70" y2="198" className="r2-line" markerEnd="url(#r2-arrow)" />
          <text x="122" y="218" textAnchor="middle" className="r2-step">
            {diagram.step2}
          </text>

          <path
            d="M 65 228 L 65 258 L 295 258 L 295 104"
            className="r2-line r2-line-accent"
            markerEnd="url(#r2-arrow)"
            fill="none"
          />
          <text x="180" y="250" textAnchor="middle" className="r2-step r2-step-accent">
            {diagram.step3}
          </text>

          <g>
            <rect x="257" y="266" width="76" height="28" rx="2" className="r2-badge" />
            <text x="295" y="284" textAnchor="middle" className="r2-badge-text">
              {diagram.step4}
            </text>
          </g>

          <text x="18" y="332" className="r2-section-label r2-muted">
            {diagram.fallback}
          </text>
          <line x1="18" y1="340" x2="342" y2="340" className="r2-divider" />

          <line
            x1="70"
            y1="370"
            x2="175"
            y2="370"
            className="r2-line r2-line-muted"
            markerEnd="url(#r2-arrow-muted)"
          />
          <text x="122" y="362" textAnchor="middle" className="r2-step r2-muted">
            {diagram.step5}
          </text>

          <line
            x1="210"
            y1="370"
            x2="285"
            y2="370"
            className="r2-line r2-line-muted"
            markerEnd="url(#r2-arrow-muted)"
          />
          <text x="247" y="362" textAnchor="middle" className="r2-step r2-muted">
            {diagram.step6}
          </text>

          <circle cx="65" cy="370" r="3" className="r2-dot" />
          <circle cx="180" cy="370" r="3" className="r2-dot" />
          <circle cx="295" cy="370" r="3" className="r2-dot r2-dot-accent" />
          <text x="65" y="394" textAnchor="middle" className="r2-node-sub">
            {diagram.browser}
          </text>
          <text x="180" y="394" textAnchor="middle" className="r2-node-sub">
            {diagram.api}
          </text>
          <text x="295" y="394" textAnchor="middle" className="r2-node-sub">
            {diagram.storage}
          </text>
        </svg>
      </div>
      {diagram.caption ? (
        <figcaption className="r2-caption">{diagram.caption}</figcaption>
      ) : null}
    </figure>
  );
}
