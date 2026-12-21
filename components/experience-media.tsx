"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MediaItem = {
  src: string;
  caption: string;
  alt: string;
};

type Props = {
  items: readonly MediaItem[];
  openImageLabel: string;
  closeImageLabel: string;
};

export function ExperienceMedia({
  items,
  openImageLabel,
  closeImageLabel,
}: Props) {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeMedia && dialog && !dialog.open) dialog.showModal();
  }, [activeMedia]);

  return (
    <>
      <div className="case-media">
        {items.map((item) => (
          <figure key={item.src} className="case-media-figure">
            <button
              type="button"
              className="case-media-trigger"
              aria-label={`${openImageLabel}: ${item.caption}`}
              onClick={() => setActiveMedia(item)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={1440}
                height={900}
                sizes="(max-width: 767px) 86vw, (max-width: 1100px) 42vw, 440px"
                className="case-media-image"
              />
            </button>
            <figcaption className="meta case-media-caption">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={activeMedia?.caption}
        onCancel={() => setActiveMedia(null)}
        onClose={() => setActiveMedia(null)}
      >
        {activeMedia ? (
          <>
            <div className="media-lightbox-head">
              <p className="meta">{activeMedia.caption}</p>
              <button
                type="button"
                className="media-lightbox-close"
                aria-label={closeImageLabel}
                onClick={() => dialogRef.current?.close()}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <Image
              src={activeMedia.src}
              alt={activeMedia.alt}
              width={1440}
              height={900}
              sizes="(max-width: 767px) 94vw, (max-width: 1300px) 90vw, 1200px"
              className="media-lightbox-image"
            />
          </>
        ) : null}
      </dialog>
    </>
  );
}
