import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const languageAlternates = {
  en: `${site.url}/en`,
  es: `${site.url}/es`,
  "x-default": `${site.url}/en`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/en`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: languageAlternates },
    },
    {
      url: `${site.url}/es`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: languageAlternates },
    },
  ];
}
