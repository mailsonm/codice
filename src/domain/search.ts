import type { ConsensusLevel, Language } from './schemas.js';
import {
  getChapterPath,
  getDossierPath,
  getGlossaryPath,
  getPassagePath,
} from './url.js';

export type SearchDocumentKind = 'dossier' | 'passage' | 'glossary' | 'chapter';

export interface SearchCorpusDossier {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
}

export interface SearchCorpusKeyTerm {
  surfacePtBr: string;
  transliteration: string;
  literalMeaning: string;
}

export interface SearchCorpusPassage {
  id: string;
  referenceLabel: string;
  bookTitlePtBr: string;
  language?: Language;
  consensusLevel?: ConsensusLevel;
  dossierSlugs?: readonly string[];
  directTranslation: string;
  transliterationPtBr: string;
  comparisonSummary: string;
  keyTerms: readonly SearchCorpusKeyTerm[];
}

export interface SearchCorpusGlossaryEntry {
  slug: string;
  term: string;
  originalScript: string;
  transliteration: string;
  language: Language;
  consensusLevel?: ConsensusLevel;
  traditionalRendering: string;
  directSense: string;
}

export interface SearchCorpusChapter {
  slug: string;
  bookTitlePtBr: string;
  title: string;
  language: Language;
  intro: string;
}

export interface SearchCorpusInput {
  dossiers: readonly SearchCorpusDossier[];
  passages: readonly SearchCorpusPassage[];
  glossary: readonly SearchCorpusGlossaryEntry[];
  chapters?: readonly SearchCorpusChapter[];
}

export interface SearchIndexEntry {
  kind: SearchDocumentKind;
  id: string;
  title: string;
  subtitle: string;
  urlPath: string;
  language?: Language;
  consensusLevel?: ConsensusLevel;
  dossierSlugs?: string[];
  searchText: string;
}

export interface SearchFilter {
  kind?: SearchDocumentKind;
  language?: Language;
  consensusLevel?: ConsensusLevel;
  dossierSlug?: string;
}

/**
 * Normalizes text for accent- and punctuation-insensitive search using NFD
 * decomposition, diacritic stripping, and whitespace collapsing.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[/:\-_.,;!?()[\]"'«»—–]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Builds a normalized flat search index over dossiers, passages, and glossary entries.
 */
export function buildSearchIndex(
  corpus: SearchCorpusInput,
): SearchIndexEntry[] {
  const entries: SearchIndexEntry[] = [];

  for (const dossier of corpus.dossiers) {
    entries.push({
      kind: 'dossier',
      id: dossier.slug,
      title: dossier.title,
      subtitle: dossier.subtitle,
      urlPath: getDossierPath(dossier.slug),
      dossierSlugs: [dossier.slug],
      searchText: normalizeSearchText(
        [dossier.slug, dossier.title, dossier.subtitle, dossier.summary].join(
          ' ',
        ),
      ),
    });
  }

  for (const passage of corpus.passages) {
    const keyTermText = passage.keyTerms
      .map((term) =>
        [term.surfacePtBr, term.transliteration, term.literalMeaning].join(' '),
      )
      .join(' ');

    entries.push({
      kind: 'passage',
      id: passage.id,
      title: passage.referenceLabel,
      subtitle: passage.comparisonSummary,
      urlPath: getPassagePath(passage.id),
      language: passage.language,
      consensusLevel: passage.consensusLevel,
      dossierSlugs: passage.dossierSlugs ? [...passage.dossierSlugs] : undefined,
      searchText: normalizeSearchText(
        [
          passage.id,
          passage.referenceLabel,
          passage.bookTitlePtBr,
          passage.directTranslation,
          passage.transliterationPtBr,
          passage.comparisonSummary,
          keyTermText,
        ].join(' '),
      ),
    });
  }

  for (const glossaryEntry of corpus.glossary) {
    entries.push({
      kind: 'glossary',
      id: glossaryEntry.slug,
      title: glossaryEntry.term,
      subtitle: `${glossaryEntry.language} — ${glossaryEntry.directSense}`,
      urlPath: getGlossaryPath(glossaryEntry.slug),
      language: glossaryEntry.language,
      consensusLevel: glossaryEntry.consensusLevel,
      searchText: normalizeSearchText(
        [
          glossaryEntry.slug,
          glossaryEntry.term,
          glossaryEntry.originalScript,
          glossaryEntry.transliteration,
          glossaryEntry.language,
          glossaryEntry.traditionalRendering,
          glossaryEntry.directSense,
        ].join(' '),
      ),
    });
  }

  for (const chapter of corpus.chapters ?? []) {
    entries.push({
      kind: 'chapter',
      id: chapter.slug,
      title: chapter.title,
      subtitle: `Leitura contínua (${chapter.language}) — ${chapter.bookTitlePtBr}`,
      urlPath: getChapterPath(chapter.slug),
      language: chapter.language,
      searchText: normalizeSearchText(
        [chapter.slug, chapter.title, chapter.bookTitlePtBr, chapter.intro, chapter.language].join(
          ' ',
        ),
      ),
    });
  }

  return entries;
}

function tokenMatches(haystack: string, token: string): boolean {
  if (haystack.includes(token)) {
    return true;
  }
  if (token.length >= 4 && token.endsWith('s')) {
    return haystack.includes(token.slice(0, -1));
  }
  return false;
}

function scoreEntry(
  entry: SearchIndexEntry,
  normalizedQuery: string,
  queryTokens: readonly string[],
): number {
  const normalizedTitle = normalizeSearchText(entry.title);
  const normalizedSubtitle = normalizeSearchText(entry.subtitle);

  if (normalizedTitle === normalizedQuery) return 100;
  if (normalizedTitle.startsWith(normalizedQuery)) return 80;
  if (normalizedTitle.includes(normalizedQuery)) return 60;
  if (normalizedSubtitle.includes(normalizedQuery)) return 40;
  if (entry.searchText.includes(normalizedQuery)) return 25;

  if (
    queryTokens.length > 0 &&
    queryTokens.every((token) => tokenMatches(entry.searchText, token))
  ) {
    const titleTokenHits = queryTokens.filter((token) =>
      tokenMatches(normalizedTitle, token),
    ).length;
    return 10 + titleTokenHits * 5;
  }

  return 0;
}

function matchesFilter(entry: SearchIndexEntry, filter?: SearchFilter): boolean {
  if (!filter) return true;
  if (filter.kind && entry.kind !== filter.kind) return false;
  if (filter.language && entry.language !== filter.language) return false;
  if (filter.consensusLevel && entry.consensusLevel !== filter.consensusLevel) return false;
  if (
    filter.dossierSlug &&
    (!entry.dossierSlugs || !entry.dossierSlugs.includes(filter.dossierSlug))
  ) {
    return false;
  }
  return true;
}

/**
 * Queries the static search index with optional combined filters and relevance ranking.
 */
export function querySearchIndex(
  index: readonly SearchIndexEntry[],
  query: string,
  filter?: SearchFilter,
): SearchIndexEntry[] {
  const normalizedQuery = normalizeSearchText(query);
  const hasActiveFilter = Boolean(
    filter?.kind || filter?.language || filter?.consensusLevel || filter?.dossierSlug,
  );

  if (normalizedQuery.length === 0) {
    return hasActiveFilter ? index.filter((entry) => matchesFilter(entry, filter)) : [];
  }

  const queryTokens = normalizedQuery.split(' ').filter(Boolean);
  const scored: Array<{ entry: SearchIndexEntry; score: number }> = [];

  for (const entry of index) {
    if (!matchesFilter(entry, filter)) {
      continue;
    }
    const score = scoreEntry(entry, normalizedQuery, queryTokens);
    if (score > 0) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.entry);
}
