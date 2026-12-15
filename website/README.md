# VEYRA Official Website

Static product-information and download website for **VEYRA** (Android-to-Windows wireless screen casting).

## Deploy on Vercel

1. Connect the GitHub repository (`https://github.com/siddharthkadbhane-pixel/VEYRA`) in Vercel.
2. Set **Root Directory** to `website`.
3. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** empty (or `.`).
4. Click **Deploy**. No environment variables, database, or backend are required.

## Structure

- `index.html` — Home
- `download/index.html` — Windows & Android downloads
- `guide/index.html` — Installation guide
- `about/index.html` — About VEYRA
- `privacy/index.html` — Code-verified privacy policy
- `styles.css` — Shared Light / Dark / System design tokens
- `app.js` — Theme switcher & link copy helper
- `assets/` — Brand logo and favicon
- `vercel.json` — Clean URLs and security headers

## Release Status

- **Windows (Microsoft Store):** Coming Soon (no Store URL published yet).
- **Android APK:** Production release signing keystore is pending. Do **not** publish a debug APK.
