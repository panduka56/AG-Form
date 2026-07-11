# CLAUDE.md — Adams Gas Stockist Portal

Project-specific instructions for Claude Code sessions.

## Project Overview

Static stockist registration form and admin dashboard for Adams Gas. No frameworks, no build step — vanilla HTML/CSS/JS. Dual-deployed:

1. **Vercel** (standalone): `https://ag-form.vercel.app` — original static deploy
2. **WordPress plugin** (production): `https://stockist.adamsgas.co.uk/ag-register/` and `/ag-admin/` — integrated into existing Hostinger WP multisite via custom plugin

## Tech Stack

- **HTML5 / CSS3 / ES6+ JavaScript** — all inline within 2 HTML files (source of truth)
- **Hosting (standalone)**: Vercel (static deploy, no framework)
- **Hosting (production)**: Hostinger WordPress multisite at `stockist.adamsgas.co.uk`
- **WordPress integration**: Custom plugin `ag-stockist-form` (standalone page templates, no theme modifications)
- **Storage**: Browser `localStorage` (`adamsgas_stockists` for submissions, `adamsgas_stockist_draft_v1` for form draft autosave)
- **External API**: Postcodes.io (free UK postcode lookup, no key needed)
- **Fonts**: Google Fonts (Outfit, Plus Jakarta Sans, JetBrains Mono)

## File Structure

```
AG-Form/
  index.html          # Public registration form (8 sections) — SOURCE OF TRUTH
  admin.html           # Password-protected admin panel — SOURCE OF TRUTH
  assets/
    adamsgas-logo.svg  # Shared navbar logo + favicon
  robots.txt           # Blocks all crawlers
  vercel.json          # Security headers + deploy config (Vercel only)
  .vercel/             # Vercel project metadata (gitignored)
  WP-LANDING-PAGE-HANDOFF.md  # Integration handoff doc (completed)
  wp-plugin/           # WordPress plugin (deployed to Hostinger)
    ag-stockist-form.zip       # Installable zip (for WP admin upload)
    ag-stockist-form/
      ag-stockist-form.php     # Plugin entry: registers page templates via filters
      templates/
        page-ag-register.php   # Form page template (standalone HTML, no WP theme)
        page-ag-admin.php      # Admin page template (standalone HTML, no WP theme)
      assets/
        css/form.css           # Extracted from index.html <style> block
        css/admin.css          # Extracted from admin.html <style> block
        js/form.js             # Extracted from index.html <script> block
        js/admin-auth.js       # Auth gate IIFE from admin.html
        js/admin-panel.js      # Admin panel IIFE from admin.html
        img/adamsgas-logo.svg  # Copy of shared brand asset
```

## Key Architecture Decisions

- **No build tools**: Everything is self-contained in HTML files. No npm, no bundler.
- **No backend**: Data lives in localStorage. Each browser has its own data.
- **Client-side auth**: Admin uses SHA-256 password hash checked via Web Crypto API. Session stored in `sessionStorage` (expires when tab closes).
- **Shared brand asset**: `assets/adamsgas-logo.svg` is used by both pages for navbar branding and favicon. Keep it local so branding does not depend on external hosting.
- **Brand colour `#FB5A12`**: The orange is the core brand identity and should remain the primary accent.
- **Warm neutral palette**: All grays have warm undertones (`#0C0A08`, `#2D2924`, etc.) to complement the orange. Keep this consistent.
- **WP plugin uses standalone templates**: Templates output full `<!DOCTYPE html>` documents. No `get_header()`/`get_footer()`. This prevents WP theme CSS/JS from interfering with the custom design.
- **Plugin does not modify the theme**: Uses `theme_page_templates` and `template_include` filters only. Zero theme files touched. Can be deactivated cleanly.

## WordPress Multisite Details

- **Network**: `adamsgas.co.uk` WordPress multisite (subdomain mode) on Hostinger
- **Subsite**: `stockist.adamsgas.co.uk` (existing site with other pages/maps)
- **Plugin activation**: Network Activated via Network Admin > Plugins
- **Page templates registered**: `agsf-register` and `agsf-admin`
- **Live URLs**:
  - Form: `https://stockist.adamsgas.co.uk/ag-register/`
  - Admin: `https://stockist.adamsgas.co.uk/ag-admin/`
- **WP pages**: Two pages created on the stockist subsite, each assigned to a custom template
- **Server path**: `/home/u515844052/domains/adamsgas.co.uk/public_html/wp-content/plugins/ag-stockist-form/`
- **SSH**: `u515844052@77.37.36.51` port `65002`

## CSS Variable System

All colours, radii, shadows, and fonts are defined as CSS `:root` variables. Both files have their own copy — **keep them in sync** when changing design tokens. admin.html has a smaller subset (missing `--orange-active`, `--orange-subtle`, `--amber`, `--radius-xl`, `--shadow-orange`, `--error-bg`, `--success-bg`).

## Form Data Schema

Each stockist entry stored in `localStorage` under key `adamsgas_stockists` has this shape:

```js
{
  id, timestamp, companyName, email, phone,
  address1, city, county, postcode, country,
  latitude, longitude,
  businessType, website,
  companyLogoData, companyLogoName,
  hasAdditionalLocations, // boolean
  depotLocations: [       // optional extra service points
    { locationName, address1, city, postcode, phone, email, notes }
  ],
  offersDelivery, deliveryRadius, offersCollection,
  equipmentSales: [], // e.g. ["Welding equipment"]
  otherGasesSupplied: [], // e.g. ["BOC", "Air Products"]
  pricingModel,
  gasCoverage,         // "All Gases", "CO2", or "Calor Gas Only"
  gasTypes: [],        // e.g. ["Helium Canisters", "CO2 Bottles"]
  cylinderSizes: [],   // e.g. ["1.5kg", "10L", "50L"]
  openingHours: {},    // e.g. { mon: {open:"09:00", close:"17:00"}, sat: {closed:true} }
  paymentMethods: []   // e.g. ["Cash", "Card", "Contactless"]
}
```

## Security

- Pages are **noindexed** via meta tags, HTTP headers, and robots.txt
- Admin is password-gated (SHA-256 hash in `admin.html` line ~699, and `admin-auth.js` in WP plugin)
- `X-Frame-Options: DENY` prevents iframe embedding (Vercel only; WP version has no frame restriction)
- `Referrer-Policy: no-referrer` prevents URL leakage (Vercel only)
- **Limitation**: Auth is client-side only. The hash is visible in source. Adequate for internal use, not for sensitive public-facing data.

## Deploy

### Vercel (standalone)

```bash
vercel --prod    # Deploys to https://ag-form.vercel.app
```

### WordPress (production)

When updating the WP plugin after changes to `index.html` or `admin.html`:

1. **Re-extract CSS/JS** from the source HTML files into `wp-plugin/ag-stockist-form/assets/`
2. **Update template HTML** in `wp-plugin/ag-stockist-form/templates/` (body content only, keep PHP asset references)
3. **Upload to server** via SCP:
   ```bash
   scp -P 65002 -r /Users/panduka/Sites/AG-Form/wp-plugin/ag-stockist-form u515844052@77.37.36.51:/home/u515844052/domains/adamsgas.co.uk/public_html/wp-content/plugins/
   ```
4. If caching is active (LiteSpeed Cache plugin is installed), purge cache from WP admin

### Important: Keep Source HTML Files as Source of Truth

The `index.html` and `admin.html` files are the canonical source. The WP plugin files are derived from them. When making changes:

1. Edit `index.html` / `admin.html` first
2. Re-extract CSS, JS, and HTML body into the WP plugin
3. Deploy to both Vercel and WordPress

## Common Tasks

- **Change admin password**: Generate new SHA-256 hash, update `HASH` constant in `admin.html` auth gate IIFE AND in `wp-plugin/ag-stockist-form/assets/js/admin-auth.js`
- **Add a form field**: Add HTML in the relevant section of `index.html`, update JS data collection in the `entry` object, update CSV export headers/rows in `admin.html`, update admin table rendering. Then re-extract CSS/JS/HTML into the WP plugin.
- **Add a new gas cylinder size**: Add a checkbox-card in the Product Range section (section 05)
- **Change opening hours defaults**: Edit the `value` attributes on time inputs and `checked` state on day toggles in section 06
- **Update WP plugin only (no source changes)**: SCP the `ag-stockist-form/` folder to the server (see Deploy section above)
- **Regenerate WP plugin zip**: `cd wp-plugin && zip -r ag-stockist-form.zip ag-stockist-form/`
