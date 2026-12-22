import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeInitScript } from "@/components/theme-init-script";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { SiteInteractionsProvider } from "@/components/site-interactions";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  const url = `${site.url}/${lang}`;

  return {
    metadataBase: new URL("https://jmpahino.dev"),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: [
      site.name,
      site.handle,
      "Software Engineering Intern Summer 2027",
      "Valladolid",
    ],
    alternates: {
      canonical: url,
      languages: {
        en: `${site.url}/en`,
        es: `${site.url}/es`,
        "x-default": `${site.url}/en`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: site.name,
      locale: lang === "en" ? "en_US" : "es_ES",
      alternateLocale: lang === "en" ? "es_ES" : "en_US",
      images: [
        {
          url: `${url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.location}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`${url}/opengraph-image`],
    },
  };
}

function getStructuredData(lang: (typeof locales)[number]) {
  const dict = getDictionary(lang);
  const url = `${site.url}/${lang}`;
  const personId = `${site.url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.handle,
        url: site.url,
        email: site.email,
        sameAs: [site.github, site.linkedin],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Valladolid",
        },
        knowsAbout: [
          "TypeScript",
          "JavaScript",
          "Python",
          "Java",
          "SQL",
          "Next.js",
          "React",
          "NestJS",
          "Node.js",
          "React Native",
          "PostgreSQL",
          "MongoDB",
          "Redis",
          "Docker",
          "AWS",
          "Cloudflare R2",
          "GitHub Actions",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.name} | ${site.handle}`,
        publisher: { "@id": personId },
        inLanguage: ["en", "es"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: lang,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${site.url}/#bereal-api`,
        name: "beReal-api",
        codeRepository: "https://github.com/chemokita13/beReal-api",
        author: { "@id": personId },
        description: "Open-source API project in the BeReal ecosystem.",
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${site.url}/#bereal-gate`,
        name: "BeRealGate",
        codeRepository: "https://github.com/chemokita13/BeRealGate",
        author: { "@id": personId },
        description: "Open-source Next.js client for the BeReal API.",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#professional-service`,
        name: `${site.name} — Software development`,
        url: site.url,
        provider: { "@id": personId },
        areaServed: {
          "@type": "City",
          name: "Valladolid",
        },
      },
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const structuredData = getStructuredData(lang);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${body.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeInitScript />
        {process.env.NODE_ENV === "production" &&
        process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ? (
          <Script
            src="https://cloud.umami.is/script.js"
            strategy="afterInteractive"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        ) : null}
        <a className="skip-link" href="#content">
          {dict.a11y.skipToContent}
        </a>
        <SiteInteractionsProvider consoleMessage={dict.console.message}>
          <SiteHeader locale={lang} dict={dict} />
          <div className="site-main">{children}</div>
          <SiteFooter locale={lang} dict={dict} />
        </SiteInteractionsProvider>
      </body>
    </html>
  );
}
