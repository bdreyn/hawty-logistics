# Hawty Logistics, LLC — Project Status

Live marketing site for a veteran-owned, female-owned hot shot trucking
company in Bullard, TX. Stack: Eleventy (plain HTML/CSS/JS, no Tailwind) +
Sveltia CMS (`/admin/`) + GitHub Pages via GitHub Actions. Contact/quote form
posts to Formspree (`apps-script/Code.gs` is kept as a Google Sheets
fallback, not wired up). Brand colors: primary `#1b7895`, secondary
`#004369`.

Repo remote: `https://github.com/bdreyn/hawty-logistics.git`

## Branches & deploys

- **`main`** = the live site at https://hawtylogistics.com (GitHub Pages,
  `deploy.yml`, custom domain via root `CNAME` file copied into `_site` by
  `.eleventy.js`; HTTPS enforced).
- **`develop`** = staging. Pushes deploy to Cloudflare Pages at
  https://hawty-logistics-preview.pages.dev (`preview-deploy.yml`,
  `cloudflare/wrangler-action@v3`, secrets `CLOUDFLARE_API_TOKEN` +
  `CLOUDFLARE_ACCOUNT_ID` — verified spelled correctly).
- **Sveltia CMS commits straight to `main`** (`backend.branch: main` in
  `admin/config.yml`) — owner's choice: CMS saves go live immediately, no
  review step. That means `main` can get ahead of `develop`: before doing
  dev work on `develop`, merge `main` into it first.
- CMS login goes through the auth worker at
  `sveltia-cms-auth.bdreyn.workers.dev`.

## Site structure

- Homepage sections live in `src/_data/homepage.json` (CMS list widget,
  reorderable/hideable). Types: hero, credentials (steel-blue band), services,
  equipment, about, quote. Navy/off-white alternation is computed by the
  `themedSections` filter; "band" types are excluded from it.
- Company info (phone, email, USDOT 6990971, MC-61958796, COI note, logo) in
  `src/_data/site.json`.
- Insurance claims shown on site: $1M auto liability, $100K cargo, COI on
  request — confirmed by the owner. No FMCSA logo (text only, by design).
- Standalone pages (privacy policy) in `src/pages/` via the Pages collection.
- Sveltia CMS script is pinned (`@sveltia/cms@5.26.1` in `admin/index.html`);
  bump deliberately.

## Still open

- Privacy policy (`src/pages/privacy-policy.md`) is placeholder text.
- No hero photo yet — slot is commented in `.hero` in `styles.css`.
- Formspree free tier: 50 submissions/month.
