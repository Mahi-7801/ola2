# OLA Electric Flagship Showcase

React + Vite + Tailwind CSS + Framer Motion showcase for Vinayaka Corporation LLP — OLA Electric Studio, Vijayawada.

This is the complete project folder. Run all commands from this directory.

## Structure

```
index.html            HTML shell, SEO meta tags and JSON-LD structured data
public/               Static assets (images, PDFs, favicons)
src/                  React components, utils, styles and data
api/                  Serverless SEO endpoints (sitemap.xml, robots.txt)
dist/                 Production build output
vite.config.js        Vite config (dev/preview SEO middleware)
tailwind.config.js    Tailwind content paths
postcss.config.js     PostCSS plugins
vercel.json           SPA rewrites for deployment
```

## Development

```bash
npm install
npm run dev
```

The dev server serves `/sitemap.xml` and `/robots.txt` dynamically with the correct host.

## Production build

```bash
npm run build
npm run preview
```

Output is written to `dist/`. On Vercel, `api/sitemap.xml.js` and `api/robots.txt.js` generate host-aware crawler files.
