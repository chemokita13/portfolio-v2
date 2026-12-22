"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { localeCookieName, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { site } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { useActiveSection } from "./site-interactions";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  copy: Dictionary["commandPalette"];
};

type PaletteItem = {
  id: string;
  label: string;
  action: () => void;
  keepOpen?: boolean;
};

export function CommandPalette({ locale, nav, copy }: Props) {
  const activeSection = useActiveSection();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [status, setStatus] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const wasOpen = useRef(false);
  const nextLocale: Locale = locale === "en" ? "es" : "en";

  const items = useMemo<PaletteItem[]>(
    () => [
      ...(["about", "experience", "projects", "contact"] as const).map((id) => ({
        id: `section-${id}`,
        label: copy.goTo.replace("{section}", nav[id]),
        action: () => {
          document.getElementById(id)?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
          window.history.replaceState(null, "", `#${id}`);
        },
      })),
      {
        id: "theme",
        label: copy.toggleTheme,
        action: () => document.querySelector<HTMLButtonElement>(".theme-toggle")?.click(),
      },
      {
        id: "language",
        label:
          nextLocale === "en"
            ? copy.switchToEnglish
            : copy.switchToSpanish,
        action: () => {
          const cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
          Reflect.set(document, "cookie", cookie);
          router.push(`/${nextLocale}${activeSection ? `#${activeSection}` : ""}`);
        },
      },
      {
        id: "email",
        label: copy.copyEmail,
        keepOpen: true,
        action: () => {
          if (!navigator.clipboard?.writeText) {
            setStatus(copy.copyFailed);
            return;
          }
          void navigator.clipboard.writeText(site.email).then(
            () => {
              trackEvent("copy_email");
              setStatus(copy.copySuccess);
            },
            () => setStatus(copy.copyFailed),
          );
        },
      },
      {
        id: "cv",
        label: copy.downloadCv,
        action: () => {
          const link = document.createElement("a");
          link.href = "/cv.pdf";
          link.download = "cv.pdf";
          document.body.append(link);
          trackEvent("cv_download");
          link.click();
          link.remove();
        },
      },
      {
        id: "github",
        label: copy.openGithub,
        action: () => {
          trackEvent("social_click", { network: "github" });
          window.open(site.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: copy.openLinkedin,
        action: () => {
          trackEvent("social_click", { network: "linkedin" });
          window.open(site.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [activeSection, copy, nav, nextLocale, router],
  );

  const filteredItems = items.filter((item) =>
    item.label.toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)),
  );

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          setQuery("");
          setSelectedIndex(0);
          setStatus("");
          setOpen(true);
        }
      }
    }

    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, [open]);

  useEffect(() => {
    if (open) {
      trackEvent("cmd_k_open");
      wasOpen.current = true;
      inputRef.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  function openPalette() {
    setQuery("");
    setSelectedIndex(0);
    setStatus("");
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  function run(item: PaletteItem | undefined) {
    if (!item) return;
    item.action();
    if (!item.keepOpen) close();
  }

  function onDialogKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    const searchFocused = event.target === inputRef.current;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (searchFocused && event.key === "ArrowDown" && filteredItems.length) {
      event.preventDefault();
      setSelectedIndex((index) => (index + 1) % filteredItems.length);
    } else if (searchFocused && event.key === "ArrowUp" && filteredItems.length) {
      event.preventDefault();
      setSelectedIndex((index) => (index - 1 + filteredItems.length) % filteredItems.length);
    } else if (searchFocused && event.key === "Enter") {
      event.preventDefault();
      run(filteredItems[selectedIndex]);
    } else if (event.key === "Tab") {
      const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
        "button:not(:disabled), input:not(:disabled)",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="command-trigger"
        aria-label={copy.triggerLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openPalette}
      >
        {copy.trigger}
      </button>

      {open ? (
        <div
          className="command-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <section
            className="command-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-title"
            onKeyDown={onDialogKeyDown}
          >
            <header className="command-heading">
              <h2 className="command-title" id="command-title">
                {copy.title}
              </h2>
              <button
                type="button"
                className="command-close"
                aria-label={copy.closeLabel}
                onClick={close}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>
            <input
              ref={inputRef}
              className="command-input"
              type="search"
              aria-label={copy.searchLabel}
              placeholder={copy.placeholder}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelectedIndex(0);
                setStatus("");
              }}
            />
            <div className="command-results" role="listbox" aria-label={copy.actionsLabel}>
              {filteredItems.length ? (
                filteredItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`command-option${index === selectedIndex ? " is-selected" : ""}`}
                    role="option"
                    aria-selected={index === selectedIndex}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => run(item)}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <p className="command-empty">{copy.empty}</p>
              )}
            </div>
            <p className="command-status" role="status" aria-live="polite">
              {status}
            </p>
          </section>
        </div>
      ) : null}
    </>
  );
}
