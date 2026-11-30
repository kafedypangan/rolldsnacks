# rolldsnacks.com (v1)

Next.js (App Router) site, statically generated, deployed on Vercel. The design system in this repo
(`tokens.json`, `components/bundle.css`, `assets/`) is used as-is; the site never redefines a style.

## Edit content (no layout changes needed)
- **All page copy:** `content/site.json`
- **Flavors, nutrition facts, ingredients, allergens:** `data/flavors.json`
  - Replace every `PLACEHOLDER` with lab results. Add/remove nutrition rows freely (`indent: 1` = sub-row).
  - `nutritionFootnote` is empty (hidden). Fill it in once FDA-approved, e.g. `*Based on PDRI 2015 for ...`.
  - Social links: add a `url` and `handle` for TikTok/Facebook in `content/site.json` and they appear.

## Do not change
- The route **`/nutrition-facts`** (`src/app/nutrition-facts/`) is printed as a QR code.
- The flavor **slugs** in `data/flavors.json` (`pizza`, `taco`, `burger`, `birria`, `sisig`) are its `#anchors`.

## How styles work
- `scripts/build-tokens.mjs` generates `src/styles/tokens.css` from `tokens.json` before every `dev`/`build`
  (the design system's `bundle.css` expects that file).
- `src/app/globals.css` imports Tailwind, the tokens and `components/bundle.css`, and maps Tailwind to the tokens
  only (`bg-surface`, `text-ink`, `text-accent`, `p-16`, `gap-24`, `text-caption`, `font-display` …).
  Tailwind's default colors and spacing are switched off.
- `bundle.css` is unlayered, so it beats Tailwind utilities on the same element; add `!` to a utility that
  must override an `rd-*` property (e.g. `p-24!`).
- Logos and photos used by the site are copied into `public/brand/` from `assets/`.

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build; both pages should show ○ (Static)
