"use client";

import { useEffect, useRef, useState } from "react";

export function EditorialMargin() {
  const fillRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;

        fillRef.current?.style.setProperty("transform", `scaleY(${ratio})`);
        setProgress(Math.round(ratio * 100));
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside className="editorial-margin" aria-hidden="true">
      <span className="editorial-margin-label">{progress}%</span>
      <span className="editorial-margin-track">
        <span className="editorial-margin-fill" ref={fillRef} />
      </span>
    </aside>
  );
}
