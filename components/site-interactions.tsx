"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

const sectionIds = ["about", "experience", "projects", "contact"] as const;
type SectionId = (typeof sectionIds)[number];

const ActiveSectionContext = createContext<SectionId | null>(null);

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

type Props = {
  children: ReactNode;
  consoleMessage: string;
};

function isSectionId(value: string): value is SectionId {
  return sectionIds.includes(value as SectionId);
}

export function SiteInteractionsProvider({
  children,
  consoleMessage,
}: Props) {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const pathname = usePathname();
  const hasLogged = useRef(false);

  useEffect(() => {
    if (!hasLogged.current) {
      console.log(consoleMessage);
      hasLogged.current = true;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    let observer: IntersectionObserver | null = null;
    const observeWithViewport = () => {
      observer?.disconnect();
      const topMargin = Math.round(window.innerHeight * 0.25);
      const bottomMargin = Math.round(window.innerHeight * 0.65);
      observer = new IntersectionObserver(
        () => {
          const markerTop = window.innerHeight * 0.3;
          const active = sections
            .map((section) => ({ section, bounds: section.getBoundingClientRect() }))
            .filter(({ bounds }) => bounds.top <= markerTop && bounds.bottom > markerTop)
            .sort((left, right) => right.bounds.top - left.bounds.top)[0];

          const id = active?.section.id;
          setActiveSection(id && isSectionId(id) ? id : null);
        },
        { rootMargin: `-${topMargin}px 0px -${bottomMargin}px 0px`, threshold: 0 },
      );
      sections.forEach((section) => observer?.observe(section));
    };

    observeWithViewport();
    window.addEventListener("resize", observeWithViewport, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeWithViewport);
    };
  }, [pathname, consoleMessage]);

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth <= 900
    ) {
      return;
    }

    const cleanups: (() => void)[] = [];

    for (const card of document.querySelectorAll<HTMLElement>(".project-card")) {
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const onPointerMove = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame) return;

        frame = window.requestAnimationFrame(() => {
          frame = 0;
          const bounds = card.getBoundingClientRect();
          const x = pointerX - bounds.left;
          const y = pointerY - bounds.top;
          const tiltX = Math.max(-2, Math.min(2, ((y / bounds.height) - 0.5) * -4));
          const tiltY = Math.max(-2, Math.min(2, ((x / bounds.width) - 0.5) * 4));

          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
          card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
        });
      };

      const onPointerLeave = () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          card.style.setProperty("--mx", "50%");
          card.style.setProperty("--my", "50%");
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        });
      };

      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(() => {
        if (frame) window.cancelAnimationFrame(frame);
        card.removeEventListener("pointermove", onPointerMove);
        card.removeEventListener("pointerleave", onPointerLeave);
      });
    }

    const cta = document.querySelector<HTMLElement>(".hero-actions .btn-primary");
    if (cta) {
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const onPointerMove = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame) return;

        frame = window.requestAnimationFrame(() => {
          frame = 0;
          const bounds = cta.getBoundingClientRect();
          let x = ((pointerX - bounds.left) / bounds.width - 0.5) * 10;
          let y = ((pointerY - bounds.top) / bounds.height - 0.5) * 10;
          const distance = Math.hypot(x, y);
          if (distance > 5) {
            x = (x / distance) * 5;
            y = (y / distance) * 5;
          }

          cta.style.setProperty("--magnetic-x", `${x.toFixed(2)}px`);
          cta.style.setProperty("--magnetic-y", `${y.toFixed(2)}px`);
        });
      };

      const onPointerLeave = () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          cta.style.setProperty("--magnetic-x", "0px");
          cta.style.setProperty("--magnetic-y", "0px");
        });
      };

      cta.addEventListener("pointermove", onPointerMove);
      cta.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(() => {
        if (frame) window.cancelAnimationFrame(frame);
        cta.removeEventListener("pointermove", onPointerMove);
        cta.removeEventListener("pointerleave", onPointerLeave);
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".section, .case"),
    );
    if (!targets.length) return;

    document.documentElement.classList.add("has-scroll-reveal");
    targets.forEach((target) => target.setAttribute("data-reveal-pending", ""));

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
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-reveal-pending"));
    };
  }, [pathname]);

  return (
    <ActiveSectionContext.Provider value={activeSection}>
      {children}
    </ActiveSectionContext.Provider>
  );
}
