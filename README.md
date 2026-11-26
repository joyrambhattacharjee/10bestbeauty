# 10Best.Beauty

A beauty-focused "10 Best" affiliate site, modeled on 10best.how. Built with
[Astro](https://astro.build) as a fast static site, with product data pulled
from the **Amazon Creators API** (the successor to the retired PA-API v5) at
build time.

## How it works

```
src/config/guides.js   ──▶  scripts/fetch-products.mjs  ──▶  src/data/products/*.json  ──▶  Astro pages
   (what guides exist)       (Creators API, build time)      (one file per guide)           (static HTML)
```

- Every entry in `src/config/guides.js` becomes a page at `/<slug>` plus a tile on the homepage.
- At build time the fetch script queries Amazon for each guide and writes one JSON file per guide.
- Astro statically generates the homepage, every guide page, legal pages, and `sitemap-index.xml`.
- The **live site makes zero Amazon calls** — it's pure static HTML (fast + cheap to host).

## Quick start

```bash
npm install

# Option A: preview with placeholder data (no Amazon keys needed)
npm run mock
npm run dev            # http://localhost:4321

# Option B: real Amazon data
cp .env.example .env   # then fill in your Creators API credentials
npm run test:auth      # confirm your token + a sample search work
npm run fetch          # pulls live products (throttled ~1/sec; takes a few minutes)
npm run dev
```

## Configuration

| File | What to edit |
|------|--------------|
| `src/config/site.js`  | Site name, domain, tagline, affiliate disclosure, `showPrices` toggle |
| `src/config/guides.js`| The list of beauty guides (slug, title, Amazon keywords, category) |
| `src/styles/global.css` | Colors and layout |

### Environment variables (`.env`)

```
AMAZON_CLIENT_ID=amzn1.application-oa2-client...   # Creators API "Credential ID"
AMAZON_CLIENT_SECRET=amzn1.oa2-cs.v1...            # Creators API "Credential Secret"
AMAZON_PARTNER_TAG=10bestbeauty-20                 # your Associates tracking id
# Optional (sensible US defaults — see .env.example):
AMAZON_TOKEN_URL=https://api.amazon.com/auth/o2/token
AMAZON_SEARCH_URL=https://creatorsapi.amazon/catalog/v1/searchItems
AMAZON_MARKETPLACE=www.amazon.com
AMAZON_SCOPE=creatorsapi::default
PRODUCTS_PER_GUIDE=40
```

> Creators API access requires an **approved Amazon Associates account**. Create
> credentials in Associates Central → Tools → Creators API → Manage Credentials.
> Auth is OAuth2 client-credentials: the script exchanges the client id/secret for
> a short-lived bearer token, then calls the JSON `searchItems` endpoint.

## Build

```bash
npm run build     # = fetch real products, then astro build  ->  dist/
npm run preview   # serve the built dist/ locally
```

Use `npm run build:mock` to build with placeholder data (no keys).

## Deploy to Cloudflare Pages

1. Push this repo to GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages →** connect your repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Settings → Environment variables:** add `AMAZON_CLIENT_ID`, `AMAZON_CLIENT_SECRET`,
   `AMAZON_PARTNER_TAG` (and the token/search/marketplace overrides if non-US).
5. **Custom domains:** add `10best.beauty` and follow the DNS instructions.

### Daily rebuild (required for Amazon compliance)

Amazon's license forbids caching product data (especially prices) for more than
**24 hours**. Keep data fresh by rebuilding daily:

1. Cloudflare Pages project → **Settings → Builds & deployments → Deploy hooks** →
   create a hook; copy its URL.
2. Create a scheduled trigger that calls that URL once a day. Easiest options:
   - A small **Cloudflare Worker** with a Cron Trigger (`0 7 * * *`) that does
     `fetch(DEPLOY_HOOK_URL, { method: 'POST' })`, or
   - Any external cron (GitHub Actions `schedule`, cron-job.org, etc.) POSTing to the hook.

Each triggered build re-runs `npm run fetch`, pulling fresh Amazon data.

## Compliance notes

- **Affiliate disclosure** appears in the footer, on every guide page, and on `/disclaimer` (required by the Amazon Operating Agreement and the FTC).
- **Prices are hidden by default** (`SITE.showPrices = false`) to avoid Amazon's price-display + 24h caching rules. Flip it on only if you also rebuild at least daily.
- All product links use Amazon's `DetailPageURL`, which already carries your partner tag, and are marked `rel="nofollow sponsored"`.

## Project structure

```
scripts/fetch-products.mjs   Creators API client (Node built-ins only)
scripts/test-auth.mjs        diagnostic: token + one sample search
scripts/generate-mock.mjs    placeholder data for local preview
src/config/                  site + guides configuration
src/lib/scoring.js           score / rating / badge logic
src/layouts/BaseLayout.astro SEO <head>, OG tags, JSON-LD
src/components/              Header, Footer, ProductCard
src/pages/index.astro        homepage
src/pages/[slug].astro       one page per guide
src/pages/*.astro            disclaimer, privacy-policy, terms, contact
```
