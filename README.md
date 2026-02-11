# Adams Gas — Stockist Registration Portal

Internal tool for registering and managing Adams Gas stockist locations. Stockists fill out a registration form; admins review submissions and export data as CSV.

**Live URL**: https://ag-form.vercel.app

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Vanilla HTML5, CSS3, ES6+ JS | No frameworks. All code inline in HTML files |
| Hosting | Vercel (static) | Free tier, zero-config static deploy |
| Storage | Browser `localStorage` | No server/database — data is per-browser |
| Fonts | Google Fonts | Outfit, Plus Jakarta Sans, JetBrains Mono |
| API | [Postcodes.io](https://postcodes.io) | Free UK postcode-to-coordinates lookup. No API key |

### Why No Framework?

This is a lightweight internal tool with 2 pages. Vanilla HTML keeps it zero-dependency, zero-build, and instantly deployable. If the project grows to need a backend or multiple pages, consider migrating to Next.js or similar.

---

## Project Structure

```
AG-Form/
├── index.html        # Public stockist registration form
├── admin.html        # Password-protected admin dashboard
├── robots.txt        # Search engine block (Disallow: /)
├── vercel.json       # Deploy config + security headers
├── CLAUDE.md         # Claude Code project instructions
├── README.md         # This file
└── .vercel/          # Vercel project metadata (gitignored)
```

---

## Pages

### Registration Form (`index.html`)

8-section form that stockists complete:

| # | Section | Key Fields |
|---|---------|-----------|
| 01 | Business Details | Company name, email, phone |
| 02 | Address | Address, city, county, postcode, country |
| 03 | Business Profile | Business type (dropdown), website |
| 04 | Services & Pricing | Delivery/collection/exchange toggles, pricing model radios |
| 05 | Product Range | Gas types (Propane/Butane/Patio/Leisure), cylinder sizes by type |
| 06 | Opening Hours | Mon–Sun with open/closed toggles, time pickers, quick presets |
| 07 | Payment Methods | Cash, Card, Contactless, Apple Pay, Google Pay, Bank Transfer |
| 08 | Map Coordinates | Postcode lookup button (auto-fills lat/lng via Postcodes.io) |

**Required fields**: Company name, email, phone, address, city, postcode, latitude, longitude.
All other fields are optional.

### Admin Dashboard (`admin.html`)

Password-protected panel showing:

- **Stats cards**: Total stockists, added today, added this week
- **Searchable table**: Company, type, email, phone, city, postcode, service badges, pricing, products, date
- **Actions**: Export CSV, delete individual entries, clear all
- **Service badges**: Colour-coded indicators for Delivery (green), Collection (blue), Exchange (purple)

---

## Data Schema

Each submission is stored as a JSON object in `localStorage` under key `adamsgas_stockists`:

```json
{
  "id": "m1abc3xy",
  "timestamp": "2026-02-11T14:30:00.000Z",
  "companyName": "Example Gas Ltd",
  "email": "info@example.co.uk",
  "phone": "01234 567890",
  "address1": "Unit 3, 12 High Street",
  "city": "Canterbury",
  "county": "Kent",
  "postcode": "CT1 2AB",
  "country": "United Kingdom",
  "latitude": "51.279800",
  "longitude": "1.083700",
  "businessType": "Garden Centre",
  "website": "https://example.co.uk",
  "offersDelivery": true,
  "deliveryRadius": "15",
  "offersCollection": true,
  "offersExchange": false,
  "pricingModel": "Adams Gas RRP",
  "gasTypes": ["Propane", "Butane", "Patio Gas"],
  "cylinderSizes": ["Propane 13kg", "Propane 47kg", "Butane 7kg"],
  "openingHours": {
    "mon": { "open": "09:00", "close": "17:00" },
    "tue": { "open": "09:00", "close": "17:00" },
    "wed": { "open": "09:00", "close": "17:00" },
    "thu": { "open": "09:00", "close": "17:00" },
    "fri": { "open": "09:00", "close": "17:00" },
    "sat": { "closed": true },
    "sun": { "closed": true }
  },
  "paymentMethods": ["Cash", "Card", "Contactless"]
}
```

---

## Design System

### Brand Colours

| Token | Hex | Usage |
|-------|-----|-------|
| `--orange` | `#FB5A12` | Primary brand / buttons / accents |
| `--orange-hover` | `#FF6E2E` | Button hover states |
| `--orange-active` | `#E04E0E` | Button pressed states |

### Warm Neutrals

All grays have warm undertones to complement the orange:

| Token | Hex |
|-------|-----|
| `--black` | `#0C0A08` |
| `--charcoal` | `#1A1714` |
| `--dark-gray` | `#2D2924` |
| `--mid-gray` | `#78736C` |
| `--border-gray` | `#E3DFD8` |
| `--light-gray` | `#F3F1EC` |
| `--off-white` | `#FAF9F5` |

### Status Colours

| Token | Hex | Usage |
|-------|-----|-------|
| `--error` | `#E5484D` | Validation errors |
| `--success` | `#30A46C` | Success states |

### Typography

| Variable | Font | Usage |
|----------|------|-------|
| `--font-display` | Outfit (800/700/600) | Headings, buttons, section titles |
| `--font-body` | Plus Jakarta Sans (400-700) | Body text, labels, inputs |
| `--font-mono` | JetBrains Mono (400-600) | Tags, badges, coordinates, section numbers |

### Custom UI Components

| Component | CSS Class | Used For |
|-----------|-----------|----------|
| Toggle switch | `.toggle`, `.toggle__track` | Service toggles, opening hours day toggles |
| Checkbox card | `.checkbox-card`, `.checkbox-card__label` | Gas types, cylinder sizes, payment methods |
| Radio card | `.radio-card`, `.radio-card__label` | Pricing model selection |
| Hours grid | `.hours-grid`, `.hours-row` | Opening hours day rows |
| Conditional field | `.conditional-field` | Delivery radius (slides open) |
| Service badge | `.badge--delivery/collection/exchange` | Admin table indicators |

---

## Security

| Measure | Implementation |
|---------|---------------|
| No search indexing | `robots.txt` (Disallow: /), `<meta name="robots">` tags, `X-Robots-Tag` header |
| Admin password | SHA-256 hash verified via Web Crypto API; session in `sessionStorage` |
| Iframe protection | `X-Frame-Options: DENY` |
| Referrer suppression | `Referrer-Policy: no-referrer` |
| MIME sniffing | `X-Content-Type-Options: nosniff` |
| XSS protection | All user data HTML-escaped via `esc()` function in admin rendering |

**Limitations**: Authentication is client-side only. The password hash is visible in page source. This is adequate for an internal tool but not suitable for protecting sensitive data at scale. For production use with real customer data, migrate to server-side auth (e.g. Supabase Auth, Vercel Auth).

---

## Deployment

### Prerequisites

- [Vercel CLI](https://vercel.com/cli) installed (`npm i -g vercel`)
- Authenticated (`vercel login`)

### Deploy

```bash
vercel --prod
```

No build step. Vercel detects static files and serves them directly. Deploys in ~10 seconds.

### Custom Domain

Configure at https://vercel.com/panduka56s-projects/ag-form/settings/domains

---

## Development

### Local Preview

Just open `index.html` in a browser. No server needed. The only feature that requires an internet connection is the Postcodes.io lookup.

For a local server (optional):

```bash
npx serve .
# or
python3 -m http.server 8000
```

### Changing the Admin Password

1. Generate a new SHA-256 hash:
   ```bash
   printf '%s' 'YOUR_NEW_PASSWORD' | shasum -a 256 | cut -d' ' -f1
   ```
2. Replace the `HASH` constant in `admin.html` (in the auth gate `<script>` block)
3. Redeploy: `vercel --prod`

### Adding a New Form Field

1. **HTML**: Add the field markup in the appropriate section of `index.html`
2. **JS (index.html)**: Add the field to the `entry` object in the form submit handler
3. **JS (index.html)**: If required, add validation to the `validators` object
4. **JS (index.html)**: Add reset logic in the success close handler
5. **JS (admin.html)**: Add column to table header and row rendering in `renderTable()`
6. **JS (admin.html)**: Add header and field to CSV export arrays
7. **Redeploy**: `vercel --prod`

### Adding a New Cylinder Size

Add a new `.checkbox-card` inside the appropriate `.product-group` in section 05:

```html
<div class="checkbox-card">
    <input type="checkbox" id="propaneNEW" name="cylinderSizes" value="Propane XXkg">
    <label class="checkbox-card__label" for="propaneNEW">
        <span class="checkbox-card__check"><svg viewBox="0 0 12 12"><path d="M2 6l3 3 5-5"/></svg></span>
        XXkg
    </label>
</div>
```

No JS changes needed — the `cylinderSizes` checkboxes are collected dynamically via `querySelectorAll`.

---

## Known Limitations

1. **No shared database** — Data is in `localStorage`, meaning each browser has its own separate dataset. Submissions on one device are not visible on another.
2. **Client-side only** — No server validation, no backend persistence. If localStorage is cleared, data is lost.
3. **No data backup** — Use "Export CSV" regularly to back up submissions.
4. **Password in source** — The admin password hash is visible in browser DevTools. Suitable for internal use only.

### Future Improvements (if needed)

- **Backend storage**: Connect to Supabase or similar for shared, persistent data
- **Server-side auth**: Vercel Auth or Supabase Auth for proper access control
- **Email notifications**: Notify admin when new stockists register
- **Map preview**: Show a map pin preview based on the coordinates
