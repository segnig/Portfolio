# Segni Girma — Portfolio

Personal portfolio of Segni Girma, Software Engineer & Data Scientist: projects, experience,
certificates, competitive programming and a working contact form.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** and a few
shadcn/ui components.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in the values
pnpm dev                     # http://localhost:3000
```

| Script           | What it does              |
| ---------------- | ------------------------- |
| `pnpm dev`       | Start the dev server      |
| `pnpm build`     | Production build (fails on type errors) |
| `pnpm start`     | Serve the production build |
| `pnpm typecheck` | Run the TypeScript compiler |
| `pnpm lint`      | Run ESLint                |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, build and a dependency audit on every push
and pull request.

## Project layout

```
app/
  page.tsx               single-page portfolio (section order lives here)
  layout.tsx             fonts, theme, SEO metadata, JSON-LD, analytics
  globals.css            design tokens (colors, fonts) and the few custom utilities
  robots.ts, sitemap.ts
  api/send-email/        contact form → Gmail (nodemailer)
  api/check-link/        live-preview check for project demo URLs
components/site/         page sections: hero, work, experience, recognition, writing, about, contact
components/ui/dialog.tsx the one shadcn primitive still used (case-study dialog)
data/                    all content: projects, experience, achievements, skills, writing, socials
lib/coding-stats.ts      live LeetCode / Codeforces stats
```

Most edits are content-only: change a file in `data/` and the page follows.

## Design

Editorial and minimal: Instrument Serif for headings, Inter for text, JetBrains Mono for small
labels; warm paper background, ink text and one burnt-orange accent, with a matching dark mode.
Colors are CSS variables at the top of `app/globals.css`. Sections are numbered with a label
column on the left; motion is a single subtle fade-in that is skipped for users who prefer
reduced motion.

## Contact form

`POST /api/send-email` sends mail through Gmail with an App Password. The recipient is set on the
server (`CONTACT_TO_EMAIL`, or `GMAIL_USER` if unset); the client never chooses it. Input is
length-limited and HTML-escaped. There is a honeypot field and a per-IP rate limit (5 messages per
10 minutes, held in memory). If the server can't send, the form opens the visitor's mail client
as a fallback instead of reporting a false success.

## Project previews

Project cards with a public demo URL show a live screenshot (via Microlink) or an embedded iframe
when the site allows framing. `/api/check-link` checks only URLs listed as `demo` in
`data/projects.ts`, and caches results for an hour.

## Content notes

- **CV:** put your résumé at `public/cv.pdf` and a "Download CV" button appears in the hero.
- **Coding stats** are fetched from the LeetCode and Codeforces APIs at build time and refreshed
  daily (the page uses ISR). If an API is down, the last known values in `lib/coding-stats.ts`
  are shown.
- **About stats** are counted from `data/` plus the live LeetCode total, so they stay accurate.

## Deployment

Deploys as-is to Vercel. Set `GMAIL_USER`, `GMAIL_APP_PASSWORD` and (optionally)
`CONTACT_TO_EMAIL` and `NEXT_PUBLIC_SITE_URL` in the project's environment variables, and turn on
Web Analytics in the Vercel dashboard (the `<Analytics />` component is already in the layout).
