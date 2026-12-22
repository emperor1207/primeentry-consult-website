import { allRoutes, notFoundMeta } from '../data/routesMeta';
import { organizationJsonLd, useSeo } from './useSeo';

/** Looks up title/description for a route from the shared route metadata. */
export function usePageSeo(path: string, extra?: { jsonLd?: object | object[] }) {
  const meta = path === '/404' ? notFoundMeta : allRoutes().find((r) => r.path === path) ?? notFoundMeta;
  useSeo({ title: meta.title, description: meta.description, path, noindex: meta.noindex, jsonLd: extra?.jsonLd ?? (path === '/' ? organizationJsonLd() : undefined) });
}
