"use client";

import Link from "next/link";
import { localeCookieName, type Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
  text: string;
  label: string;
};

export function LanguageHint({ locale, text, label }: Props) {
  const next: Locale = locale === "en" ? "es" : "en";

  function onSelect() {
    const cookie = `${localeCookieName}=${next}; path=/; max-age=31536000; samesite=lax`;
    Reflect.set(document, "cookie", cookie);
  }

  return (
    <Link
      className="meta hero-language-hint"
      href={`/${next}`}
      hrefLang={next}
      aria-label={label}
      onClick={onSelect}
    >
      <span>{text}</span>
    </Link>
  );
}
