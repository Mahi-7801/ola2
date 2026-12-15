import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const SITE_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/specs', priority: '0.9', changefreq: 'monthly' },
  { path: '/savings', priority: '0.7', changefreq: 'monthly' },
  { path: '/ownership', priority: '0.7', changefreq: 'monthly' },
  { path: '/editions', priority: '0.8', changefreq: 'monthly' },
  { path: '/community', priority: '0.6', changefreq: 'weekly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-of-use', priority: '0.3', changefreq: 'yearly' },
];

function sitemapXml(base) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = SITE_ROUTES.map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

function robotsTxt(base) {
  return `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
}

function seoFiles() {
  const middleware = (req, res, next) => {
    if (!req.url) return next();
    const pathname = req.url.split('?')[0];
    if (pathname !== '/sitemap.xml' && pathname !== '/robots.txt') return next();

    const host = req.headers.host || 'localhost:5173';
    const forwarded = req.headers['x-forwarded-proto'];
    const proto = (forwarded || (host.includes('localhost') || host.startsWith('127.') ? 'http' : 'https'))
      .split(',')[0]
      .trim();
    const base = `${proto}://${host}`;

    res.setHeader(
      'Content-Type',
      pathname === '/sitemap.xml'
        ? 'application/xml; charset=utf-8'
        : 'text/plain; charset=utf-8'
    );
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end(pathname === '/sitemap.xml' ? sitemapXml(base) : robotsTxt(base));
  };

  return {
    name: 'seo-files',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
