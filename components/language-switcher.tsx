"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookieName, locales, type Locale } from "@/lib/i18n/config";
import { useActiveSection } from "./site-interactions";

type Props = {
  locale: Locale;
  label: string;
};

export function LanguageSwitcher({ locale, label }: Props) {
  const pathname = usePathname();
  const activeSection = useActiveSection();

  function hrefFor(nextLocale: Locale) {
    const base = pathname ?? `/${locale}`;
    const segments = base.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = nextLocale;
      return `${segments.join("/") || `/${nextLocale}`}${activeSection ? `#${activeSection}` : ""}`;
    }
    return `/${nextLocale}${activeSection ? `#${activeSection}` : ""}`;
  }

  function onSelect(nextLocale: Locale) {
    const cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    Reflect.set(document, "cookie", cookie);
  }

  return (
    <nav className="lang-switch" aria-label={label}>
      {locales.map((item, index) => {
        const active = item === locale;
        return (
          <span key={item} className="lang-switch-item">
            {index > 0 ? <span className="lang-sep" aria-hidden="true">/</span> : null}
            <Link
              href={hrefFor(item)}
              className={`meta lang-link${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              hrefLang={item}
              onClick={() => onSelect(item)}
            >
              {item.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
