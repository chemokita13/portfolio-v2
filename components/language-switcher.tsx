"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { localeCookieName, locales, type Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
  label: string;
};

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

export function LanguageSwitcher({ locale, label }: Props) {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);

  function hrefFor(nextLocale: Locale) {
    const base = pathname ?? `/${locale}`;
    const segments = base.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = nextLocale;
      return `${segments.join("/") || `/${nextLocale}`}${hash}`;
    }
    return `/${nextLocale}${hash}`;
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
