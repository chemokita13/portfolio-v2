# jmpahino.dev

Personal bilingual (`en` / `es`) software engineering portfolio for **José María Pahino Leibu**, built to showcase production case studies, open-source work, and engineering notes while staying fast, accessible, and privacy-respecting.

🌐 **Live:** [jmpahino.dev](https://www.jmpahino.dev) · 📬 **Contact:** `hola@jmpahino.dev`

---

## Highlights

- **Bilingual i18n (`en` / `es`):** Strictly typed dictionaries in `lib/i18n/dictionaries.ts`, dedicated `/en` and `/es` App Router routes, and language switching that preserves the active `#section` hash.
- **Editorial Design System (Zero Tailwind):** Pure semantic CSS with custom properties and full **Day / Night** theme tokens in `app/globals.css`.
- **Interactive Yet Lightweight:**
  - **Scrollspy & sticky context:** `IntersectionObserver`-based active navigation, sticky left-column metadata with mini-KPIs, and right-margin engineering notes on wide screens (`>= 1280px`).
  - **Command Palette (`⌘K` / `Ctrl+K`):** Quick navigation, theme/language toggling, clipboard email copy, CV download, and social links.
  - **Desktop-only micro-interactions:** Spotlight hover, subtle card tilt, and magnetic primary CTA strictly isolated behind `@media (hover: hover) and (pointer: fine)` and `prefers-reduced-motion`.
  - **Skill marquee:** Monochrome SVG icon strip with edge fade (`mask-image`) that pauses on hover.
- **Hardened Contact Flow:** Server-side **Zod** validation, **Cloudflare Turnstile** verification, honeypot field, rate limiting, and **Resend** + **React Email** templates (owner notification and personalized bilingual confirmation).
- **Rich Case Studies & Media:**
  - *Diveinside SL:* Responsive two-column gallery (mobile `scroll-snap` carousel) with interactive lightbox and Night-mode brightness calibration.
  - *Academia Policial CyL:* Clean 4-column SVG sequence diagram illustrating direct-to-**Cloudflare R2** presigned uploads with automatic backend proxy fallback on CORS failure.
  - *Open Source:* `beReal-api` & `BeRealGate` architecture diagram and repository showcase.
- **SEO / GEO / AEO Ready:** Bilingual metadata, `hreflang` alternates, canonical URLs, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `public/llms.txt`.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router) & TypeScript
- **Styling:** Semantic CSS (`app/globals.css`) with CSS variables & Day/Night themes
- **Contact & Email:** [Resend](https://resend.com/), [React Email](https://react.email/), [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/), [Zod](https://zod.dev/)
- **Verification:** ESLint, TypeScript (`tsc`), and Playwright (visual & responsive checks across desktop and mobile)

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **pnpm** 9+

### Installation

```bash
git clone https://github.com/chemokita13/portfolio-v2.git
cd portfolio-v2
pnpm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure your keys:

```env
# Resend
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL="Portfolio <contact@jmpahino.dev>"
CONTACT_TO_EMAIL="hola@jmpahino.dev"

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=...
TURNSTILE_SECRET_KEY=...
```

> **Note:** For local development and preview deployments, you can use Cloudflare Turnstile's official dummy test keys.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the local development server |
| `pnpm build` | Creates an optimized production build |
| `pnpm start` | Runs the production server locally |
| `pnpm lint` | Runs ESLint across the repository |
| `pnpm exec tsc --noEmit` | Runs strict TypeScript type-checking |

---

## Project Structure

```text
app/                # App Router routes ([lang]), layout, globals.css, API routes
components/         # UI components (Header, CommandPalette, Diagrams, Lightbox, etc.)
emails/             # Bilingual React Email templates (notification & confirmation)
lib/i18n/           # Typed dictionaries (en / es) and i18n helpers
public/             # Optimized images, cv.pdf, and llms.txt
```

---

## Privacy & License

All public contact details are limited to `hola@jmpahino.dev`. No personal data, phone numbers, or private client codebases are included in this repository.

© 2026 José María Pahino Leibu.