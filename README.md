# olsson-streams-web

Marketing website for **OlssonStreams** — the streaming product spanning the
Android app, installable PWA (web/iPhone), and Android TV app.

Static site built with **Astro 5 + Tailwind CSS v4**. No client-side framework,
no runtime API calls — pages are pre-rendered at build time.

## Pages

- `/` — landing page: hero, platform cards, per-product showcases with real
  screenshots, features, access story, getting-started steps, FAQ.
- `/download` — download hub: Android APK, web app, iPhone install guide,
  Android TV APK + pairing notes.

## Commands

```sh
npm install
npm run dev      # local dev server
npm run build    # outputs static site to dist/
npm run preview  # serve the production build locally
```

## Deployment

Cloudflare Pages: build command `npm run build`, output directory `dist/`.
Deploys automatically on push to `main` once the repo is connected.

## Where content comes from

- **All copy** (features, FAQs, steps, showcase text, screenshot lists) lives in
  `src/data/content.ts` — edit there, never in the components.
- **App versions & APK links** are fetched at build time from the public API
  endpoints `GET /api/v1/app/config` (Android/web) and `/api/v1/app/config/tv`
  (TV) in `src/lib/site.ts`. Rebuilds pick up new releases automatically.
- **Screenshots** are committed under `public/screenshots/` (optimized JPEGs).
  Full-size originals are kept locally in `raw-screenshots/` (gitignored).
- **Brand assets** (Sora font, wordmark, glyph, icons) are copied from the PWA
  repo's `public/` folder.

## Structure

```
src/
  data/content.ts      # every string of marketing copy, typed
  lib/site.ts          # build-time API fetches + shared URLs
  layouts/Base.astro   # <head>, reveal-on-scroll script
  components/          # Nav, Footer, Hero, Platforms, ProductShowcase,
                       # Features, Access, Steps, Faq + device frames
  pages/               # index.astro, download.astro (composition only)
  styles/global.css    # Tailwind v4 theme tokens + .btn utilities
public/screenshots/    # optimized screenshot JPEGs
```

Adding a platform or swapping a screenshot is a data edit in
`src/data/content.ts` — no component changes needed.
