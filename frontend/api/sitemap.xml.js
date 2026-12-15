export default function handler(req, res) {
  const host = req.headers.host || 'localhost';
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0];
  const base = `${proto}://${host}`;

  const paths = [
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

  const today = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map(
      ({ path, priority, changefreq }) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.status(200).send(xml);
}
