# CLAUDE.md — Adams Gas Stockist Portal

Project-specific instructions for Claude Code sessions.

## Project Overview

Static stockist registration form and admin dashboard for Adams Gas. No frameworks, no build step — vanilla HTML/CSS/JS served directly by Vercel.

## Tech Stack

- **HTML5 / CSS3 / ES6+ JavaScript** — all inline within 2 HTML files
- **Hosting**: Vercel (static deploy, no framework)
- **Storage**: Browser `localStorage` (`adamsgas_stockists` for submissions, `adamsgas_stockist_draft_v1` for form draft autosave)
- **External API**: Postcodes.io (free UK postcode lookup, no key needed)
- **Fonts**: Google Fonts (Outfit, Plus Jakarta Sans, JetBrains Mono)

## File Structure

```
AG-Form/
  index.html      # Public registration form (8 sections)
  admin.html       # Password-protected admin panel
  assets/
    adamsgas-logo.svg # Shared navbar logo + favicon
  robots.txt       # Blocks all crawlers
  vercel.json      # Security headers + deploy config
  .vercel/         # Vercel project metadata (gitignored)
```

## Key Architecture Decisions

- **No build tools**: Everything is self-contained in HTML files. No npm, no bundler.
- **No backend**: Data lives in localStorage. Each browser has its own data.
- **Client-side auth**: Admin uses SHA-256 password hash checked via Web Crypto API. Session stored in `sessionStorage` (expires when tab closes).
- **Shared brand asset**: `assets/adamsgas-logo.svg` is used by both pages for navbar branding and favicon. Keep it local so branding does not depend on external hosting.
- **Brand colour `#FB5A12`**: The orange is the core brand identity and should remain the primary accent.
- **Warm neutral palette**: All grays have warm undertones (`#0C0A08`, `#2D2924`, etc.) to complement the orange. Keep this consistent.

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
- Admin is password-gated (SHA-256 hash in `admin.html`, line ~699)
- `X-Frame-Options: DENY` prevents iframe embedding
- `Referrer-Policy: no-referrer` prevents URL leakage
- **Limitation**: Auth is client-side only. The hash is visible in source. Adequate for internal use, not for sensitive public-facing data.

## Deploy

```bash
vercel --prod    # Deploys to https://ag-form.vercel.app
```

No build step required. Vercel serves static files directly.

## Common Tasks

- **Change admin password**: Generate new SHA-256 hash, update `HASH` constant in admin.html auth gate IIFE
- **Add a form field**: Add HTML in the relevant section, update JS data collection in the `entry` object, update CSV export headers/rows in admin.html, update admin table rendering
- **Add a new gas cylinder size**: Add a checkbox-card in the Product Range section (section 05)
- **Change opening hours defaults**: Edit the `value` attributes on time inputs and `checked` state on day toggles in section 06
