import type { BibliographyRef, BibliographySource, Language } from '../domain/schemas.js';

export interface LanguageMeta {
  isRtl: boolean;
  langCode: 'he' | 'arc' | 'el';
  scriptClass: 'script-hebrew' | 'script-greek';
}

export function getLanguageMeta(language: Language): LanguageMeta {
  const isRtl = language === 'hebraico' || language === 'aramaico';
  const langCode =
    language === 'hebraico'
      ? 'he'
      : language === 'aramaico'
        ? 'arc'
        : 'el';
  const scriptClass = isRtl ? 'script-hebrew' : 'script-greek';
  return { isRtl, langCode, scriptClass };
}

export function formatBibliographyRef(
  ref: BibliographyRef,
  sourceMap: Map<string, BibliographySource>,
): string {
  const source = sourceMap.get(ref.sourceId);
  const base = source
    ? `${source.authors.join(', ')} (${source.year}). ${source.title}.`
    : ref.sourceId;
  return ref.locator ? `${base} (${ref.locator})` : base;
}
