import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { ActiveSiteNav } from "./active-site-nav";
import { CommandPalette } from "./command-palette";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const navItems = ["about", "experience", "projects", "contact"] as const;

export function SiteHeader({ locale, dict }: Props) {
  const items = navItems.map((key) => ({
    key,
    href: `/${locale}#${key}`,
    label: dict.nav[key],
  }));

  return (
    <header className="site-header">
      <div className="page-frame site-header-inner">
        <Link className="brand" href={`/${locale}`} aria-label={dict.a11y.home}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">{site.handle}</span>
        </Link>

        <ActiveSiteNav items={items} label={dict.a11y.mainNav} />

        <div className="site-controls">
          <a
            className="header-cv"
            href="/cv.pdf"
            download
            aria-label={dict.hero.ctaCv}
          >
            {dict.nav.cv}
            <span aria-hidden="true">↓</span>
          </a>
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          <ThemeToggle
            toDay={dict.a11y.themeToDay}
            toNight={dict.a11y.themeToNight}
          />
          <CommandPalette locale={locale} nav={dict.nav} copy={dict.commandPalette} />
          <MobileMenu
            items={items}
            openLabel={dict.a11y.openMenu}
            closeLabel={dict.a11y.closeMenu}
            menuLabel={dict.a11y.mobileMenu}
          />
        </div>
      </div>
    </header>
  );
}
