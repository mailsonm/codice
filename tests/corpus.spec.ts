import { describe, expect, it } from 'vitest';
import { buildSearchIndex } from '../src/domain/search.js';
import { clearCorpusCache, loadValidatedCorpus } from '../src/lib/content-loader.js';

describe('SEAM-08: real corpus validation gate', () => {
  it('loads and validates the entire real corpus with Wave 3C exact counts', () => {
    clearCorpusCache();
    const corpus = loadValidatedCorpus();

    expect(corpus.dossiers).toHaveLength(12);
    expect(corpus.passages).toHaveLength(64);
    expect(corpus.glossary).toHaveLength(41);
    expect(corpus.chapters).toHaveLength(12);
    expect(corpus.chapterMap.get('gen-1')?.verses).toHaveLength(31);
    expect(corpus.chapterMap.get('gen-2')?.verses).toHaveLength(25);
    expect(corpus.chapterMap.get('gen-3')?.verses).toHaveLength(24);
    expect(corpus.chapterMap.get('rut-1')?.verses).toHaveLength(22);
    expect(corpus.chapterMap.get('rut-2')?.verses).toHaveLength(23);
    expect(corpus.chapterMap.get('rut-3')?.verses).toHaveLength(18);
    expect(corpus.chapterMap.get('rut-4')?.verses).toHaveLength(22);
    expect(corpus.chapterMap.get('jon-1')?.verses).toHaveLength(17);
    expect(corpus.chapterMap.get('jon-2')?.verses).toHaveLength(10);
    expect(corpus.chapterMap.get('jon-3')?.verses).toHaveLength(10);
    expect(corpus.chapterMap.get('jon-4')?.verses).toHaveLength(11);
    expect(corpus.chapterMap.get('phm-1')?.verses).toHaveLength(25);
    expect(corpus.bibliography.length).toBeGreaterThanOrEqual(72);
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
