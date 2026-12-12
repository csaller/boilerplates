# SolidJS on Cloudflare Workers

A small site starter: SolidJS, Solid Router, Vite, TypeScript, a consent-gated PostHog setup and static assets served by Cloudflare Workers.

## Quick start

```bash
pnpm install
cp .env.example .env   # optional: set VITE_POSTHOG_KEY
pnpm dev               # http://localhost:5173
```

| Script           | What it does                                            |
| ---------------- | ------------------------------------------------------- |
| `pnpm dev`       | Vite dev server.                                        |
| `pnpm build`     | Build the SPA to `dist`.                                |
| `pnpm preview`   | Serve the production build locally.                     |
| `pnpm test`      | Vitest in jsdom.                                        |
| `pnpm typecheck` | `tsc --noEmit`.                                         |
| `pnpm lint`      | ESLint with type-aware and Solid rules.                 |
| `pnpm format`    | Prettier.                                               |
| `pnpm deploy`    | Build, then `wrangler deploy` the assets to Cloudflare. |

## Layout

```
index.html                    Static metadata for crawlers and link previews. Edit by hand.
public/                       Copied as is: favicon, manifest, robots.txt, sitemap.xml.
src/index.tsx                 Entrypoint: routes and analytics start-up.
src/site.ts                   Site name and contact email used by the components.
src/analytics.ts              Cookie consent and PostHog. The only file that imports posthog-js.
src/components/               Layout (router root), Nav, Footer, CookieBanner. CSS sits next to each.
src/pages/                    Home, Privacy (placeholder), NotFound.
src/styles/global.css         Design tokens, reset, buttons and headings.
test/                         Tests for the consent logic.
wrangler.jsonc                Worker config: static assets with SPA fallback.
```

## How it works

- Vite compiles the SPA to `dist`. Cloudflare serves it as static assets and returns `index.html` for unknown paths (`not_found_handling: "single-page-application"`), so the client router handles every URL.
- `Layout` is the router root. It wraps each page with the nav, footer and cookie banner, and sends one `$pageview` per route change.
- Analytics are off until a visitor clicks Accept. The answer lives in `localStorage`. Without `VITE_POSTHOG_KEY`, PostHog never starts, even after accepting.
- `VITE_*` variables are bundled into the page. Set them in the environment that runs `pnpm build`, and never put secrets there.

## Making it yours

- **Name and contact**: edit `src/site.ts`, then the `<title>`, description and `og:` tags in `index.html`, `public/site.webmanifest`, and the domain in `public/robots.txt` and `public/sitemap.xml`.
- **Colors and type**: change the palette and semantic tokens at the top of `src/styles/global.css`. Components only use the semantic tokens.
- **A new page**: add `src/pages/<Name>.tsx`, add a `<Route>` in `src/index.tsx`, and list it in `public/sitemap.xml`.
- **Privacy policy**: `src/pages/Privacy.tsx` is a placeholder. Replace it with a real policy.
- **No analytics**: delete `src/analytics.ts`, `CookieBanner`, the `$pageview` effect in `Layout`, the `posthog-js` dependency and `test/analytics.test.ts`.
- **Link preview image**: add `public/og.png` (1200x630) and uncomment the image tags in `index.html`.
- **Custom domain**: add `routes` to `wrangler.jsonc`.
- **An API**: add a Worker (`main` in `wrangler.jsonc`) that handles `/api/*`, or deploy the `hono` boilerplate and call it from here.
- **Rename**: change `name` in `wrangler.jsonc` and `package.json`.

## Notes

- Solid is on 1.x, Solid Router on 0.x. `vite-plugin-solid` 2.x does not support Solid 2 yet.
- `typescript` stays on 6.x because `typescript-eslint` does not support 7 yet.
