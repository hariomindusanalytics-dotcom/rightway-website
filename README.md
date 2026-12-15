# Rightway Packaging Industries — Website

Next.js 16 (App Router, Cache Components) · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · React Three Fiber.
Plan and client checklist live in [`../docs`](../docs).

## Run locally

```bash
npm install
cp .env.example .env         # fill SMTP_* and MAIL_TO; without them forms log leads to the console
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Where things live

| What | Where |
|---|---|
| All text, numbers, contacts, machines, clients | `content/*.ts` — edit here, never inside components |
| Design tokens (colours, type scale, buttons) | `app/globals.css` — use `t-display / t-h1 / t-h2 / t-h3 / t-h4 / t-lead / t-body / t-small / t-eyebrow` |
| Page sections | `components/sections/` |
| Hero carton video | `components/sections/HeroVideo.tsx`, files in `public/videos/hero-carton-*` (1080 desktop / 720 mobile, WebM + MP4, poster + still). To swap the film, re-export with a pure-white background and keep the same file names |
| 3D carton (no longer used in the hero) | `components/three/` (artwork drawn in `cartonTextures.ts`) |
| Scroll reveals | add `data-reveal`, `data-reveal-stagger`, `data-split`, `data-count`, `data-parallax` to any element; each page ends with `<PageReveals />` |
| Forms + validation | `components/forms/ContactForm.tsx`, `lib/forms.ts` (shared client/server schema), `app/api/*`, SMTP mail in `lib/email.ts` |

## Replacing images when the client sends originals

Current images are cropped out of the client's PDF brochure by `scripts/extract_brochure_assets.py`.
To replace one, save the new file under a **new file name** in `public/` and update the path where it is referenced
(`content/*.ts` or the component). Don't overwrite a file at the same path: browsers and the `/_next/image` cache keep
serving the old picture for that URL, so the change doesn't show up for people who have already visited.

- Certificates: `public/logos/certs/`
- Accessories photo: after replacing, remove `imageContain: true` in `content/services.ts`

Search the code for `TODO(client)` to find every detail still awaiting client confirmation.

## Deploy (Vercel)

1. Import the repo in Vercel, framework preset **Next.js**.
2. Add env vars from `.env.example` (SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM_NAME, MAIL_TO).
3. Add domain `rightwaypack.com`. Check existing MX records first so the client's email keeps working.
