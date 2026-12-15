// Builds /sitemap.xml listing every page, with the date it was last updated.
import type { APIRoute } from 'astro';
import { getProducts } from '../lib/products';
import { SITE, BUILD_DATE } from '../lib/seo';

export const GET: APIRoute = async () => {
  const products = await getProducts();
  const pages = [
    { path: '/', priority: '1.0' },
    ...products.map((p) => ({ path: `/templates/${p.slug}/`, priority: p.hideFromShop ? '0.6' : '0.8' })),
  ];
  const lastmod = BUILD_DATE.slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
