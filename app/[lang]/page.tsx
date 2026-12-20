import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { site } from "@/lib/site";

export default async function LocaleHome({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main id="content" className="page-frame home">
      <section className="home-hero" aria-label={site.name}>
        <div className="home-intro">
          <p className="meta home-kicker">
            <span>{dict.home.location}</span>
            <span className="meta-dot" aria-hidden="true" />
            <span>{dict.home.availability}</span>
          </p>
          <h1 className="home-title">{site.name}</h1>
          <p className="home-lead">
            <span className="home-role">{dict.home.role} </span>
            {dict.home.intro}
          </p>
        </div>

        <div className="home-aside">
          <div className="home-aside-block">
            <p className="meta">{dict.a11y.languageSwitcher}</p>
            <p className="home-aside-value">{dict.home.languageName}</p>
          </div>
          <div className="home-aside-block">
            <p className="meta">Status</p>
            <p className="home-aside-value">{dict.home.note}</p>
          </div>
          <div className="home-aside-block">
            <p className="meta">Contact</p>
            <a className="home-aside-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="home-sections" aria-label="Sections">
        {(["about", "experience", "projects", "contact"] as const).map((key) => (
          <a key={key} className="home-section-link" href={`/${lang}#${key}`} id={key}>
            <span className="meta home-section-index">{key}</span>
            <span className="home-section-label">{dict.nav[key]}</span>
          </a>
        ))}
      </section>
    </main>
  );
}
