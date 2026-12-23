# Development guide

Back to the [README](../README.md).

## Ballistic model

Elevation comes from the distance and the powder charges, using the in-game model: `elevation in degrees = meters × 0.012 ÷ charges`. The maximum elevation is 60°, there are 1 to 6 charges, each charge adds 5 km of range and the maximum is 30 km.

## Commands

```sh
bun install --frozen-lockfile
bun run dev       # local dev server
bun run verify    # format + type-check + build + SEO + dependency audit
bun run build     # production build only
bun run preview   # serve the production build
```

## Repository structure

- `src/components/`: calculator, shot cards, history and SVG instruments.
- `src/lib/ballistics.ts`: the fictional game's calculation rules.
- `src/lib/store.ts`: browser-local matches and volleys.
- `src/lib/i18n.ts`: English and Spanish interface copy, and the switch between `/` and `/es/`.
- `index.html`, `es/index.html`: head, metadata and structured data of each language.
- `src/content/about.ts`: visible guide and FAQ of each language, added at build time.
- `404.html`: page for addresses that do not exist.
- `scripts/verify-seo.mjs`: generated metadata, sitemap and asset checks.

`bun.lock` is the only dependency lockfile. Run `bun run format` and `bun run verify` before a change is published. Production builds are static; no server account or database is required. The deployment workflow verifies the public homepage and sitemap after publishing.
