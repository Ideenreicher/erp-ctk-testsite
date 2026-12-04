import type { APIRoute } from 'astro';

/**
 * sitemap.xml – wird beim Build aus allen Seiten in src/pages erzeugt.
 * Neue .astro-Seiten erscheinen automatisch. Absolute URLs, weil die Seite
 * unter https://www.ctk.gmbh/bs/ ausgeliefert wird (siehe .github/workflows/deploy.yml).
 */
const SITE_URL = 'https://www.ctk.gmbh/bs';

const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
  .filter((route) => !route.includes('[') && !route.split('/').some((part) => part.startsWith('_')) && route !== '404')
  .map((route) => (route === 'index' ? '/' : `/${route.replace(/\/index$/, '')}/`))
  .sort();

export const GET: APIRoute = () => {
  const urls = pages.map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
