# Hawty Logistics, LLC — Project Status

This is the **`develop`** branch: the full scaffold. Stack: Eleventy (plain
HTML/CSS/JS, no Tailwind) + Sveltia CMS (`/admin/`) + GitHub Pages via
GitHub Actions. Contact form posts to Formspree (`apps-script/Code.gs` is
kept as a Google Sheets fallback, not wired up). Brand colors: primary `#1b7895`, secondary
`#004369`.

`main` carries a separate, deliberately minimal "coming soon" static page —
see `main`'s own `CLAUDE.md` for its status.

Repo remote: `https://github.com/bdreyn/hawty-logistics.git`

## Status as of 2026-12-28

- Branch split done: this branch (`develop`) holds the full scaffold —
  reorderable/hideable homepage sections (`src/_data/homepage.json` +
  Sveltia list widget) and a Pages collection for standalone content like
  regulatory pages. Pushed to `origin/develop`.
- Sveltia CMS's `backend.branch` here is set to `develop`, so CMS edits
  commit here, not to `main`.
- `main` has been stripped down to a minimal coming-soon page and pushed —
  no CMS, no contact form, no Apps Script on that branch.
- Sveltia CMS is pinned to an exact version in `admin/index.html`
  (`@sveltia/cms@5.26.1`) so `/admin/` can't silently pick up a new or
  compromised release. Bump it deliberately.
- Dependency audit 2026-12-28: `npm audit fix` cleared 12 build-time vulns
  (Eleventy 3.1.6 → 3.2.0); `npm audit` reports 0.

## Next steps (agreed plan)

1. ~~Split into two branches~~ — done.
2. ~~Add a Cloudflare Pages preview deploy on `develop`~~ — done.
   `.github/workflows/preview-deploy.yml` deploys every push to `develop`
   via `cloudflare/wrangler-action@v3` to Pages project
   `hawty-logistics-preview`; secrets `CLOUDFLARE_API_TOKEN` +
   `CLOUDFLARE_ACCOUNT_ID` verified spelled correctly, runs succeeding.
3. When ready to launch, merge `develop → main` to replace "coming soon"
   with the full live site.

## Still open / blocking full functionality

- Contact form posts to a real Formspree endpoint (see README). If ever
  switched back to Apps Script, `apps-script/Code.gs` already includes the
  `_gotcha` honeypot and `sanitizeCell` Sheets-formula guard; the fetch
  would need `mode: "no-cors"`.
- Real logo file present at `src/assets/img/logo.svg` but should be checked
  against the actual brand asset before launch.
- No custom domain chosen/wired yet — no `CNAME` file, and no `pathPrefix`
  is currently set in `.eleventy.js`. If this deploys to the GitHub Pages
  project subpath (`bdreyn.github.io/hawty-logistics/`) before a custom
  domain is wired, root-relative asset/nav paths will 404 — the prior
  scaffold hit exactly this and fixed it with an Eleventy `pathPrefix` +
  `url` filter; apply the same fix here if needed before launch.
