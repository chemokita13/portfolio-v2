<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules — jmpahino.dev

- **Workflow:** Follow `ROADMAP.md` strictly, one milestone per session. Propose a concise plan before editing code and stop at milestone gates.
- **Languages & routing:** Bilingual `en` / `es` with indexable routes, reciprocal `hreflang`, cookie-persisted manual override, and a visible switcher that preserves route and anchor.
- **Theme:** Day/Night switch with no initial flash (`data-theme` / class synced before paint). Keep advanced hover effects scoped to `@media (hover: hover) and (pointer: fine)` and honor `prefers-reduced-motion`.
- **Visual craft:** Use Server Components by default; isolate `'use client'` to small interactive islands. Avoid generic AI/template styling.
- **Projects & truth:** Lead with Open Source (`beReal-api` + `BeRealGate`). Personal projects: `tetris`, `revolut-tracker` (verify rename), plus Three.js/React Minecraft and TensorFlow CNN digits only if accurate/verified. Exclude `victory-launcher` from the main showcase and never present unsold/unverified client landings as closed sales.
- **Privacy (strict):** Public email is `hola@jmpahino.dev`. Never put phone numbers, physical addresses, birth dates, or `jmpahino13@gmail.com` in source code, UI, JSON-LD, `/llms.txt`, or public PDFs.
- **Contact security:** Enforce server-side Cloudflare Turnstile verification, honeypot, `zod` validation, basic rate limiting, and Resend notifications/confirmations without echoing arbitrary user HTML/links.
- **Assets & env:** Canonical public assets are `/avatar.jpg` and `/cv.pdf`. Keep `.env.example` as the only env template; never commit real secrets or `.env` values.
- **Verification:** Run `lint`, typecheck, and `build`, plus Playwright CLI checks on desktop (`1440px`) and mobile (`390px`).
- **Styling:** Keep using semantic CSS classes and theme variables in `app/globals.css` (do NOT mix in Tailwind utility classes for new sections).
