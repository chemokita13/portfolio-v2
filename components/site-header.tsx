import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { site } from "@/lib/site";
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

        <nav className="site-nav" aria-label={dict.a11y.mainNav}>
          {items.map((item) => (
            <a key={item.key} className="meta nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-controls">
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          <ThemeToggle
            toDay={dict.a11y.themeToDay}
            toNight={dict.a11y.themeToNight}
            dayLabel={dict.theme.day}
            nightLabel={dict.theme.night}
          />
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
