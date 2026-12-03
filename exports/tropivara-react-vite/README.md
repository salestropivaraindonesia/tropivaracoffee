# Tropivara — React + Vite (cPanel edition)

Standalone React + Vite + React Router single-page site, synchronized with the latest Lovable content. No TanStack, Nitro, SSR, server functions, or Cloudflare Workers. The main Lovable project remains at the repository root.

## Run locally
    npm install
    npm run dev

## Build
    npm install
    npm run build      # outputs dist/
    npm run preview   # optional local check of the production build

## Deploy to cPanel
1. Open File Manager → `public_html` (or your domain's document root).
2. Upload everything inside `dist/`, including the hidden `.htaccess` file. Enable "Show Hidden Files" in File Manager settings.
3. Do not upload `src`, `node_modules`, or configuration files to `public_html`.
4. `.htaccess` sends every page address to `index.html`, so direct product links and page refreshes work.

Page titles and social tags are set per page in the browser by `src/lib/router-compat.tsx`. Photos are local files in `public/media/` and are copied into `dist/media/` during the build; photo credits remain in `src/assets/PHOTO-CREDITS.md`.
