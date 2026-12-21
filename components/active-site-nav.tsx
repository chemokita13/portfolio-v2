"use client";

import { useActiveSection } from "./site-interactions";

type Item = {
  key: "about" | "experience" | "projects" | "contact";
  href: string;
  label: string;
};

type Props = {
  items: Item[];
  label: string;
};

export function ActiveSiteNav({ items, label }: Props) {
  const activeSection = useActiveSection();

  return (
    <nav className="site-nav" aria-label={label}>
      {items.map((item) => {
        const active = activeSection === item.key;

        return (
          <a
            key={item.key}
            className={`meta nav-link${active ? " is-active" : ""}`}
            href={item.href}
            aria-current={active ? "location" : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
