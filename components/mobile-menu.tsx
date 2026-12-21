"use client";

import { useEffect, useState } from "react";
import { useActiveSection } from "./site-interactions";

type Item = { key: string; href: string; label: string };

type Props = {
  items: Item[];
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
};

export function MobileMenu({
  items,
  openLabel,
  closeLabel,
  menuLabel,
}: Props) {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="menu-button"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="menu-button-lines" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      {open ? (
        <div className="mobile-panel" id="mobile-nav">
          <nav className="mobile-nav" aria-label={menuLabel}>
            {items.map((item) => (
              <a
                key={item.key}
                className={`mobile-nav-link${activeSection === item.key ? " is-active" : ""}`}
                href={item.href}
                aria-current={activeSection === item.key ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="meta mobile-nav-index" aria-hidden="true">
                  {item.key}
                </span>
                <span className="mobile-nav-label">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
