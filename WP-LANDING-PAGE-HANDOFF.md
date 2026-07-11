# AG Form Landing Page Integration Handoff

**Status: COMPLETED** (2026-02-11)

## 1) What We Did

Integrated the AG Form app into the existing WordPress multisite at `stockist.adamsgas.co.uk` as two standalone pages, without modifying the theme, DNS, or any existing WP pages.

### Live URLs

- **Registration form**: `https://stockist.adamsgas.co.uk/ag-register/`
- **Admin panel**: `https://stockist.adamsgas.co.uk/ag-admin/`

### Original Vercel deploy (still live)

- `https://ag-form.vercel.app`

## 2) Non-Negotiable Constraints (all met)

- [x] Keep `stockist.adamsgas.co.uk` hosted in Hostinger WP (no DNS cutover to Vercel)
- [x] Add AG Form as pages on the existing WP site
- [x] Do not break existing WP pages, menu, or WooCommerce behavior
- [x] Keep current AG Form design/UX intact (pixel-perfect)
- [x] No theme modifications

## 3) Implementation Approach Chosen

**WordPress plugin with standalone page templates** — not a child theme, not an iframe.

Why this was chosen over the alternatives from the original handoff:
- **Not a child theme**: The existing site could not have theme changes. A plugin is cleaner and fully self-contained.
- **Not an iframe**: Avoided cross-origin localStorage restrictions, X-Frame-Options issues, and Safari cookie limitations.
- **Standalone templates**: Templates output full `<!DOCTYPE html>` documents, so WP theme CSS/JS never interferes with the custom design.

## 4) What Was Built

### Plugin: `ag-stockist-form` (v1.0.0)

```
wp-plugin/ag-stockist-form/
  ag-stockist-form.php              # Plugin entry point
  templates/
    page-ag-register.php             # Registration form (standalone HTML)
    page-ag-admin.php                # Admin panel (standalone HTML)
  assets/
    css/form.css                     # Form styles (1894 lines, extracted from index.html)
    css/admin.css                    # Admin styles (578 lines, extracted from admin.html)
    js/form.js                       # Form logic (1051 lines, extracted from index.html)
    js/admin-auth.js                 # Auth gate IIFE (39 lines, extracted from admin.html)
    js/admin-panel.js                # Admin panel IIFE (256 lines, extracted from admin.html)
    img/adamsgas-logo.svg            # Brand logo (copied from assets/)
```

### How the Plugin Works

1. **`ag-stockist-form.php`** hooks into two WordPress filters:
   - `theme_page_templates`: Registers two template options in the WP page editor dropdown
   - `template_include`: When a page uses one of our templates, loads the plugin's PHP file instead of the theme's
2. **Templates** output complete HTML documents (no `get_header()`/`get_footer()`), so the WP theme's styles and scripts never load on these pages
3. **Asset paths** use `AGSF_PLUGIN_URL` constant (defined in the main plugin file) with `esc_url()` escaping
4. **Inter-page links** use absolute paths (`/ag-register/`, `/ag-admin/`) instead of the original `index.html`/`admin.html` references

### Changes From Original Source Files

| Original | WordPress Plugin |
|----------|-----------------|
| `src="assets/adamsgas-logo.svg"` | `src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>"` |
| `href="admin.html"` | `href="/ag-admin/"` |
| `href="index.html"` | `href="/ag-register/"` |
| Inline `<style>` blocks | External CSS files in `assets/css/` |
| Inline `<script>` blocks | External JS files in `assets/js/` |
| `<link rel="icon" href="assets/adamsgas-logo.svg">` | `<link rel="icon" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>">` |

No logic, styling, or HTML structure was changed. The form is pixel-perfect identical to the Vercel version.

## 5) WordPress Environment Details

| Detail | Value |
|--------|-------|
| WordPress type | Multisite (subdomain mode) |
| WP version | 6.9.1 |
| Network domain | `adamsgas.co.uk` |
| Subsite | `stockist.adamsgas.co.uk` |
| Hosting | Hostinger |
| Server | `uk-fast-web1734` |
| SSH user | `u515844052` |
| SSH host | `77.37.36.51` |
| SSH port | `65002` |
| WP root | `/home/u515844052/domains/adamsgas.co.uk/public_html/` |
| Plugin path | `/home/u515844052/domains/adamsgas.co.uk/public_html/wp-content/plugins/ag-stockist-form/` |
| Plugin activation | Network Activated |
| Theme | Bricks (not modified) |
| Caching | LiteSpeed Cache (purge after updates) |

## 6) Installation Steps (Completed 2026-02-11)

1. Built plugin locally at `/Users/panduka/Sites/AG-Form/wp-plugin/ag-stockist-form/`
2. Uploaded via SCP:
   ```bash
   scp -P 65002 -r /Users/panduka/Sites/AG-Form/wp-plugin/ag-stockist-form u515844052@77.37.36.51:/home/u515844052/domains/adamsgas.co.uk/public_html/wp-content/plugins/
   ```
3. Network Activated the plugin from Network Admin > Plugins
4. Created WP page on `stockist.adamsgas.co.uk`:
   - Title: `AG Register`, Slug: `ag-register`, Template: **AG Stockist — Registration Form**
5. Created WP page on `stockist.adamsgas.co.uk`:
   - Title: `AG Admin`, Slug: `ag-admin`, Template: **AG Stockist — Admin Panel**
6. Both pages are live and functional

## 7) How to Update the Plugin

When changes are made to the source `index.html` or `admin.html`:

1. Make changes to source HTML files first (they are the source of truth)
2. Re-extract CSS into `wp-plugin/ag-stockist-form/assets/css/`
3. Re-extract JS into `wp-plugin/ag-stockist-form/assets/js/`
4. Update template HTML body in `wp-plugin/ag-stockist-form/templates/`
5. Upload via SCP:
   ```bash
   scp -P 65002 -r /Users/panduka/Sites/AG-Form/wp-plugin/ag-stockist-form u515844052@77.37.36.51:/home/u515844052/domains/adamsgas.co.uk/public_html/wp-content/plugins/
   ```
6. Purge LiteSpeed Cache from WP admin if caching is active

## 8) Storage/Data Note (Still Applies)

Current AG Form persists data in browser `localStorage`, which is per-browser, not shared.

The WP plugin preserves this behavior exactly. Data submitted at `stockist.adamsgas.co.uk/ag-register/` is viewable at `stockist.adamsgas.co.uk/ag-admin/` **on the same browser** (same origin = shared localStorage).

For production lead capture with shared data, a backend upgrade is needed (Phase 2):
- WordPress REST API endpoint / custom post type
- External DB (Supabase, etc.)

## 9) Acceptance Criteria (all met)

- [x] `https://stockist.adamsgas.co.uk/ag-register/` serves the registration form
- [x] `https://stockist.adamsgas.co.uk/ag-admin/` serves the admin panel
- [x] Design/UX is pixel-perfect match to Vercel version
- [x] Existing pages on `stockist.adamsgas.co.uk` still work
- [x] No DNS changes were made
- [x] No theme modifications were made
- [x] Plugin can be deactivated cleanly without side effects
- [x] Admin password protection works identically
- [x] Postcode lookup (Postcodes.io API) works
- [x] Draft autosave/restore works
- [x] CSV export works
