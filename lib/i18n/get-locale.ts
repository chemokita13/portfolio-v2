import { defaultLocale, isLocale, type Locale } from "./config";

export function getLocaleFromAcceptLanguage(value: string | null): Locale {
  if (!value) return defaultLocale;

  const candidates = value
    .split(",")
    .map((part) => {
      const [tagPart, ...params] = part.trim().split(";");
      const quality = params
        .find((param) => param.trim().startsWith("q="))
        ?.split("=")[1];
      return {
        tag: tagPart.toLowerCase(),
        q: quality ? Number.parseFloat(quality) : 1,
      };
    })
    .filter((candidate) => candidate.tag && Number.isFinite(candidate.q))
    .sort((a, b) => b.q - a.q);

  for (const candidate of candidates) {
    if (isLocale(candidate.tag)) return candidate.tag;
    const base = candidate.tag.split("-")[0];
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}
