import { describe, expect, it } from 'vitest';
import { buildSearchIndex } from '../src/domain/search.js';
import { clearCorpusCache, loadValidatedCorpus } from '../src/lib/content-loader.js';

describe('SEAM-08: real corpus validation gate', () => {
  it('loads and validates the entire real corpus with Wave 3A exact counts', () => {
    clearCorpusCache();
    const corpus = loadValidatedCorpus();

    expect(corpus.dossiers).toHaveLength(10);
    expect(corpus.passages).toHaveLength(41);
    expect(corpus.glossary).toHaveLength(29);
    expect(corpus.chapters).toHaveLength(2);
    expect(corpus.chapterMap.get('gen-1')?.verses).toHaveLength(31);
    expect(corpus.chapterMap.get('phm-1')?.verses).toHaveLength(25);
    expect(corpus.bibliography.length).toBeGreaterThanOrEqual(56);
  });

  it('builds a search index covering all dossiers, passages, glossary entries, and chapters', () => {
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
