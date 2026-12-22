import { canonicalIdToSlug } from './canonical';

export interface OpenGraphInput {
  title: string;
  description: string;
  path: string;
  siteUrl: string;
  basePath?: string;
  type?: 'website' | 'article';
}

export interface OpenGraphMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website' | 'article';
  ogUrl: string;
}

function normalizeBase(base?: string): string {
  if (!base || base === '/') {
    return '/';
  }
  const trimmed = base.replace(/^\/+|\/+$/g, '');
  return trimmed.length === 0 ? '/' : `/${trimmed}/`;
}

/**
 * Prefixes a route or asset path with the configured base path without
 * introducing duplicate slashes.
 */
export function withBase(path: string, base?: string): string {
  const normalizedBase = normalizeBase(base);
  const cleanPath = path.replace(/^\/+/, '');
  if (cleanPath.length === 0) {
    return normalizedBase;
  }
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Returns the route path for a passage given its canonical USFM ID or slug.
 */
export function getPassagePath(idOrSlug: string, base?: string): string {
  const slug = idOrSlug.includes('/')
    ? canonicalIdToSlug(idOrSlug)
    : idOrSlug;
  return withBase(`/passagens/${slug}/`, base);
}

/**
 * Returns the route path for a thematic dossier.
 */
export function getDossierPath(slug: string, base?: string): string {
  return withBase(`/dossies/${slug}/`, base);
}

/**
 * Returns the route path for a continuous chapter reading page.
 */
export function getChapterPath(slug: string, base?: string): string {
  return withBase(`/leitura/${slug}/`, base);
}

/**
 * Returns the route path for a glossary entry.
 */
export function getGlossaryPath(slug: string, base?: string): string {
  return withBase(`/dicionario/${slug}/`, base);
}

/**
 * Builds consistent canonical URL and Open Graph metadata for static routes.
 */
export function buildOpenGraphMeta(input: OpenGraphInput): OpenGraphMeta {
  const origin = new URL(input.siteUrl).origin;
  const routePath = withBase(input.path, input.basePath);
  const canonicalUrl = new URL(routePath, origin).toString();
  const ogType = input.type ?? 'website';

  return {
    title: input.title,
    description: input.description,
    canonicalUrl,
    ogTitle: input.title,
    ogDescription: input.description,
    ogType,
    ogUrl: canonicalUrl,
  };
}
