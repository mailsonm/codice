import { describe, expect, it } from 'vitest';
import { buildSearchIndex } from '../src/domain/search.js';
import { loadValidatedCorpus } from '../src/lib/content-loader.js';

describe('SEAM-08: real corpus validation gate', () => {
  it('loads and validates the entire real corpus with Phase 1 Beta exact counts', () => {
    const corpus = loadValidatedCorpus();

    expect(corpus.bibliography.length).toBeGreaterThanOrEqual(1);
    expect(corpus.dossiers).toHaveLength(7);
    expect(corpus.passages).toHaveLength(29);
    expect(corpus.glossary).toHaveLength(20);
  });

  it('builds a non-empty search index covering all dossiers, passages, and glossary entries', () => {
    const corpus = loadValidatedCorpus();
    const index = buildSearchIndex(corpus);

    const expectedCount =
      corpus.dossiers.length +
      corpus.passages.length +
      corpus.glossary.length +
      corpus.chapters.length;
    expect(index).toHaveLength(expectedCount);
  });
});
