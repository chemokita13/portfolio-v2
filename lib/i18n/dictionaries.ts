import type { Locale } from "./config";

export const dictionaries = {
  en: {
    locale: "en",
    label: "English",
    meta: {
      title: "José María Pahino Leibu — Software engineering student",
      description:
        "Software engineering student based in Valladolid, Spain. Building reliable software and open to Summer 2027 internships.",
    },
    a11y: {
      skipToContent: "Skip to content",
      mainNav: "Main navigation",
      home: "Go to home page",
      languageSwitcher: "Language",
      themeToNight: "Switch to night theme",
      themeToDay: "Switch to day theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mobileMenu: "Mobile menu",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    theme: {
      day: "Day",
      night: "Night",
    },
    home: {
      location: "Valladolid, Spain",
      availability: "Open to Summer 2027 internships",
      role: "Software engineering student.",
      intro:
        "Building reliable software with care for product, performance, and the people using it.",
      note: "Portfolio in progress.",
      languageName: "English",
    },
    footer: {
      emailLabel: "Email",
      copyright: "José María Pahino Leibu",
    },
  },
  es: {
    locale: "es",
    label: "Español",
    meta: {
      title: "José María Pahino Leibu — Estudiante de ingeniería informática",
      description:
        "Estudiante de ingeniería informática en Valladolid, España. Construyo software fiable y busco prácticas en verano de 2027.",
    },
    a11y: {
      skipToContent: "Saltar al contenido",
      mainNav: "Navegación principal",
      home: "Ir a la página de inicio",
      languageSwitcher: "Idioma",
      themeToNight: "Cambiar a tema noche",
      themeToDay: "Cambiar a tema día",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      mobileMenu: "Menú móvil",
    },
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    theme: {
      day: "Día",
      night: "Noche",
    },
    home: {
      location: "Valladolid, España",
      availability: "Disponible para prácticas en verano de 2027",
      role: "Estudiante de ingeniería informática.",
      intro:
        "Construyo software fiable con cuidado por el producto, el rendimiento y las personas que lo usan.",
      note: "Portfolio en construcción.",
      languageName: "Español",
    },
    footer: {
      emailLabel: "Correo",
      copyright: "José María Pahino Leibu",
    },
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
