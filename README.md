# AZIT Manikpuri — Wedding Photography Portfolio

Clean, modular static website for **AZIT MANIKPURI** (Mumbai & Jaipur — Season 2026–2027), built with Warm Ivory & Burnished Brown editorial styling, shared navigation/footer injection, per-page JavaScript controllers, deduplicated media assets, and a built-in `localStorage` Studio Admin CMS.

## Folder Structure

```text
AZIT/
├── index.html                  # Enter cover page (5×3 tile grid, center wordmark, shutter curtain -> home.html)
├── home.html                   # Home page (6-image auto-crossfading hero, 2 unique highlights, stories, calendar)
├── gallery.html                # Rasam highlights, IG-style story viewer, scroll-snap swipe gallery & lightbox
├── stories.html                # Featured couple monograph & wedding story archive index
├── story.html                  # Individual couple story with 2-col diptych / full-width collage & lightbox
├── about.html                  # Studio portrait, biography, metrics, commissions (₹), and FAQ accordion
├── enquire.html                # Booking enquiry form, 2026–2027 availability calendar, direct contact
├── admin.html                  # Studio Admin CMS & Analytics (Home, Gallery, Stories, About, Enquire, Backup)
├── assets/
│   ├── css/
│   │   ├── style.css           # Shared base styles (.brand-cursive, .material-symbols-outlined, .no-scrollbar)
│   │   └── motion.css          # Theme tokens, footer, calendar, hamburger, lazy-load & scroll motion
│   ├── js/
│   │   ├── tailwind-config.js  # Single source of truth for Tailwind theme colors, fonts, and spacing
│   │   ├── data.js             # Default studio data, MEDIA_LIBRARY, legacy path migration, escapeHtml, CMS storage
│   │   ├── layout.js           # Shared DRY mobile header, drawer, desktop sidebar & dark espresso footer
│   │   ├── motion.js           # Scroll progress, masked heading reveals, lazy curtain, parallax, shutter-open
│   │   └── pages/              # Page-specific controllers
│   │       ├── home.js
│   │       ├── gallery.js
│   │       ├── stories.js
│   │       ├── story.js
│   │       ├── about.js
│   │       ├── enquire.js
│   │       └── admin.js
│   └── images/                 # 8 unique deduplicated PNG photographs (~13.46 MB total)
├── docs/
│   └── design-system.md        # Editorial design system reference
└── README.md
```

## Quick Customization Guide

- **Social & Contact Icons in Footer**: Edit `SOCIAL_LINKS` in `assets/js/layout.js` (replace `'#'` with live Instagram, WhatsApp, `mailto:`, Facebook, and Pinterest URLs).
- **Default Copy, Stories, Calendar & Packages**: Edit `assets/js/data.js` (or update live in `admin.html`, which saves to browser `localStorage` under `azit_manikpuri_studio_v12`).
- **Theme Colors & Fonts**: Edit `assets/js/tailwind-config.js` and the `:root` variables in `assets/css/motion.css`.
- **Adding New Photos**: Place optimized images inside `assets/images/` and reference them as `assets/images/<filename>` (or upload directly in `admin.html`).

## Running Locally

Open `index.html` directly in a browser, or serve the root folder with any static server:

```bash
npx serve .
```

## Production Notes

- **Enquiry Form**: Currently stores enquiries inside the browser's `localStorage` (visible in `admin.html` → **Enquire & Inbox**). For live client emails, connect the submit handler in `assets/js/pages/enquire.js` to Formspree, Web3Forms, or a custom backend endpoint.
- **Image Optimization**: The 8 unique PNG images total ~13.46 MB (already deduplicated down from ~31 MB across 18 legacy copies). Converting them to WebP/AVIF is recommended before final production deployment for faster mobile loading.
