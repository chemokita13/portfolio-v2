import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";
import { EmailIcon, GithubIcon, LinkedInIcon } from "./social-icons";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const year = 2026;

export function SiteFooter({ locale, dict }: Props) {
  return (
    <footer className="site-footer">
      <div className="page-frame site-footer-inner">
        <div className="footer-left">
          <p className="meta">{dict.footer.emailLabel}</p>
          <a className="footer-email" href={`mailto:${site.email}`}>
            <EmailIcon className="social-icon" />
            {site.email}
          </a>
          <div className="footer-links">
            <a className="meta footer-link" href={site.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon className="social-icon" />
              {dict.footer.github}
            </a>
            <a className="meta footer-link" href={site.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedInIcon className="social-icon" />
              {dict.footer.linkedin}
            </a>
          </div>
        </div>

        <div className="footer-right">
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          <p className="meta footer-copy">
            <span>© {year} {dict.footer.copyright}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
