"use client";

import { useEffect, useRef, type ComponentProps } from "react";

function useRevealRef<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const target = ref.current;
    if (
      !target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    document.documentElement.classList.add("has-scroll-reveal");
    target.setAttribute("data-reveal-pending", "");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.removeAttribute("data-reveal-pending");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      target.removeAttribute("data-reveal-pending");
    };
  }, []);

  return ref;
}

export function RevealSection(props: ComponentProps<"section">) {
  const ref = useRevealRef<HTMLElement>();
  return <section {...props} ref={ref} />;
}

export function RevealArticle(props: ComponentProps<"article">) {
  const ref = useRevealRef<HTMLElement>();
  return <article {...props} ref={ref} />;
}
