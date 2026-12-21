"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Diagram = Extract<
  Dictionary["experience"]["items"][number],
  { diagram: unknown }
>["diagram"];

type Props = {
  diagram: NonNullable<Diagram>;
  ariaLabel: string;
};

type SequenceSvgProps = {
  diagram: NonNullable<Diagram>;
  ariaLabel: string;
  idPrefix: string;
};

function SequenceSvg({ diagram, ariaLabel, idPrefix }: SequenceSvgProps) {
  const primaryArrow = `${idPrefix}-arrow-primary`;
  const fallbackArrow = `${idPrefix}-arrow-fallback`;

  return (
    <svg
      className="r2-diagram"
      viewBox="0 0 1000 760"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker
          id={primaryArrow}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" className="r2-arrow-fill-primary" />
        </marker>
        <marker
          id={fallbackArrow}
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

      <rect x="26" y="118" width="208" height="430" className="r2-lane" />
      <rect x="271" y="118" width="208" height="430" className="r2-lane" />
      <rect x="521" y="118" width="208" height="430" className="r2-lane" />
      <rect x="766" y="118" width="208" height="430" className="r2-lane" />

      <g>
        <rect x="40" y="36" width="180" height="66" rx="2" className="r2-node" />
        <text x="130" y="65" textAnchor="middle" className="r2-node-label">
          {diagram.next}
        </text>
        <text x="130" y="84" textAnchor="middle" className="r2-node-sub">
          {diagram.nextSub}
        </text>
      </g>
      <g>
        <rect x="285" y="36" width="180" height="66" rx="2" className="r2-node" />
        <text x="375" y="65" textAnchor="middle" className="r2-node-label">
          {diagram.api}
        </text>
        <text x="375" y="84" textAnchor="middle" className="r2-node-sub">
          {diagram.apiSub}
        </text>
      </g>
      <g>
        <rect
          x="535"
          y="36"
          width="180"
          height="66"
          rx="2"
          className="r2-node r2-node-accent"
        />
        <text x="625" y="65" textAnchor="middle" className="r2-node-label">
          {diagram.storage}
        </text>
        <text x="625" y="84" textAnchor="middle" className="r2-node-sub">
          {diagram.storageSub}
        </text>
      </g>
      <g>
        <rect x="780" y="36" width="180" height="66" rx="2" className="r2-node" />
        <text x="870" y="65" textAnchor="middle" className="r2-node-label">
          {diagram.database}
        </text>
        <text x="870" y="84" textAnchor="middle" className="r2-node-sub">
          {diagram.databaseSub}
        </text>
      </g>

      <text x="34" y="151" className="r2-section-label">
        {diagram.direct}
      </text>
      <line x1="34" y1="160" x2="966" y2="160" className="r2-divider" />

      <line x1="130" y1="174" x2="130" y2="538" className="r2-lifeline" />
      <line x1="375" y1="174" x2="375" y2="538" className="r2-lifeline" />
      <line x1="625" y1="174" x2="625" y2="538" className="r2-lifeline" />
      <line x1="870" y1="174" x2="870" y2="538" className="r2-lifeline" />

      <line
        x1="140"
        y1="220"
        x2="365"
        y2="220"
        className="r2-sequence-line r2-sequence-line-primary"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text x="252" y="207" textAnchor="middle" className="r2-step">
        {diagram.request}
      </text>

      <line
        x1="365"
        y1="270"
        x2="140"
        y2="270"
        className="r2-sequence-line r2-sequence-line-primary"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text x="252" y="292" textAnchor="middle" className="r2-step">
        {diagram.signed}
      </text>

      <line
        x1="140"
        y1="348"
        x2="615"
        y2="348"
        className="r2-sequence-line r2-sequence-line-primary"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text
        x="377"
        y="335"
        textAnchor="middle"
        className="r2-step r2-step-accent"
      >
        {diagram.put}
      </text>

      <line
        x1="140"
        y1="416"
        x2="365"
        y2="416"
        className="r2-sequence-line r2-sequence-line-primary"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text
        x="252"
        y="403"
        textAnchor="middle"
        className="r2-step r2-step-route"
      >
        {diagram.confirm}
      </text>

      <line
        x1="390"
        y1="480"
        x2="855"
        y2="480"
        className="r2-sequence-line r2-sequence-line-primary"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text x="622" y="467" textAnchor="middle" className="r2-step">
        {diagram.persist}
      </text>

      <line
        x1="855"
        y1="520"
        x2="390"
        y2="520"
        className="r2-sequence-line"
        markerEnd={`url(#${primaryArrow})`}
      />
      <text x="622" y="542" textAnchor="middle" className="r2-step r2-step-muted">
        {diagram.stored}
      </text>

      <rect
        x="26"
        y="576"
        width="948"
        height="158"
        rx="2"
        className="r2-fallback-box"
      />
      <text x="44" y="604" className="r2-section-label r2-step-muted">
        {diagram.fallback}
      </text>
      <line x1="44" y1="614" x2="956" y2="614" className="r2-divider" />

      <line
        x1="140"
        y1="657"
        x2="365"
        y2="657"
        className="r2-sequence-line r2-sequence-line-fallback"
        markerEnd={`url(#${fallbackArrow})`}
      />
      <text
        x="252"
        y="644"
        textAnchor="middle"
        className="r2-step r2-step-route r2-step-muted"
      >
        {diagram.proxy}
      </text>

      <line
        x1="390"
        y1="700"
        x2="615"
        y2="700"
        className="r2-sequence-line r2-sequence-line-fallback"
        markerEnd={`url(#${fallbackArrow})`}
      />
      <text x="502" y="724" textAnchor="middle" className="r2-step r2-step-muted">
        {diagram.putObject}
      </text>
    </svg>
  );
}

export function R2UploadDiagram({ diagram, ariaLabel }: Props) {
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const idPrefix = useId().replace(/:/g, "");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (expanded && dialog && !dialog.open) dialog.showModal();
  }, [expanded]);

  return (
    <>
      <figure className="r2-figure">
        <div className="r2-figure-head">
          <p className="meta r2-figure-label">{diagram.title}</p>
          <button
            type="button"
            className="r2-expand"
            onClick={() => setExpanded(true)}
          >
            {diagram.openLabel}
          </button>
        </div>
        <div className="r2-diagram-wrap">
          <SequenceSvg
            diagram={diagram}
            ariaLabel={ariaLabel}
            idPrefix={`${idPrefix}-preview`}
          />
        </div>
        <figcaption className="r2-caption">{diagram.caption}</figcaption>
      </figure>

      <dialog
        ref={dialogRef}
        className="media-lightbox r2-lightbox"
        aria-label={diagram.title}
        onCancel={() => setExpanded(false)}
        onClose={() => setExpanded(false)}
      >
        <div className="media-lightbox-head">
          <p className="meta">{diagram.title}</p>
          <button
            type="button"
            className="media-lightbox-close"
            aria-label={diagram.closeLabel}
            onClick={() => dialogRef.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="r2-lightbox-canvas">
          <SequenceSvg
            diagram={diagram}
            ariaLabel={`${ariaLabel}. ${diagram.caption}`}
            idPrefix={`${idPrefix}-lightbox`}
          />
        </div>
      </dialog>
    </>
  );
}
