import { useEffect } from 'react';
import { site } from '../data/site';

interface SeoInput { title: string; description: string; path: string; noindex?: boolean; jsonLd?: object | object[] }

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', content);
};

const absolute = (path: string) => `${site.url || window.location.origin}${path}`;

/** Sets title, description, canonical, Open Graph / Twitter tags, robots and optional JSON-LD for the current route. */
export function useSeo({ title, description, path, noindex, jsonLd }: SeoInput) {
  useEffect(() => {
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    const url = absolute(path === '/' ? '/' : path);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = url;
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name);
    setMeta('property', 'og:image', absolute('/images/og-image.jpg'));
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', absolute('/images/og-image.jpg'));

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (jsonLd) {
      const s = document.createElement('script');
      s.type = 'application/ld+json'; s.id = id; s.text = JSON.stringify(jsonLd);
      document.head.appendChild(s);
    }
    return () => { document.getElementById(id)?.remove(); };
  }, [title, description, path, noindex, jsonLd]);
}

/** Organization data uses ONLY facts supplied by the business. No ratings, reviews, addresses or phone landlines are invented. */
export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url || undefined,
  logo: site.url ? `${site.url}/images/logo-mark.png` : undefined,
  email: site.email,
  sameAs: [site.social.facebook, site.social.instagram, site.social.threads, site.social.upwork],
});
