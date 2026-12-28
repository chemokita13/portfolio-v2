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
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const slideStep = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  const handleScroll = () => {
    const track = trackRef.current;
    const step = slideStep();
    if (!track || step === 0) return;
    const index = Math.round(track.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(index, 0), items.length - 1));
  };

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    const step = slideStep();
    if (!track || step === 0) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: index * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setActiveIndex(index);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeMedia && dialog && !dialog.open) dialog.showModal();
  }, [activeMedia]);

  return (
    <>
      <div ref={trackRef} className="case-media" onScroll={handleScroll}>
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

      {items.length > 1 ? (
        <div className="case-media-dots">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className={
                index === activeIndex
                  ? "case-media-dot is-active"
                  : "case-media-dot"
              }
              aria-label={item.caption}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      ) : null}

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
