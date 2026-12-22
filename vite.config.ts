import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { allRoutes } from './src/data/routesMeta';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Build-time SEO:
 *  - injects the real site URL into index.html (Netlify provides URL automatically; VITE_SITE_URL overrides it)
 *  - writes one HTML file per route with its own <title>, description, canonical and Open Graph tags
 *    (so crawlers and link previews that do not run JavaScript still see page-specific metadata)
 *  - writes sitemap.xml (excluding noindex drafts) and robots.txt
 */
function seo(siteUrl: string): Plugin {
  let outDir = 'dist';
  return {
    name: 'primeentry-seo',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir); },
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const routes = allRoutes();
      for (const r of routes) {
        if (r.path === '/') continue;
        const url = `${siteUrl}${r.path}`;
        let html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(r.description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(r.description)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(r.description)}$2`);
        if (r.noindex) html = html.replace('content="index, follow"', 'content="noindex, nofollow"');
        const file = resolve(outDir, `.${r.path}`, 'index.html');
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = routes.filter((r) => !r.noindex).map((r) => `  <url><loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
      writeFileSync(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      writeFileSync(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /samples/\nDisallow: /.netlify/\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
      if (siteUrl.includes('your-domain.example')) console.warn('\n[seo] No site URL found. Set VITE_SITE_URL (Netlify sets URL automatically). Using a placeholder in sitemap/canonical tags.\n');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || process.env.URL || 'https://your-domain.example').replace(/\/$/, '');
  return {
    plugins: [react(), seo(siteUrl)],
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(env.VITE_SITE_URL || (process.env.URL ?? '')) },
    resolve: { alias: { '@': resolve(process.cwd(), 'src') } },
    build: { target: 'es2020', sourcemap: false, chunkSizeWarningLimit: 600 },
  };
});
