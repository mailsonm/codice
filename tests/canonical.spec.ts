import { describe, expect, it } from 'vitest';
import {
  USFM_BOOKS,
  canonicalIdToSlug,
  compareCanonicalIds,
  formatCanonicalPtBr,
  parseCanonicalId,
  slugToCanonicalId,
} from '../src/domain/canonical.js';

describe('SEAM-01: canonical USFM 3.0 domain', () => {
  it('contains all 66 canonical books in USFM 3.0 order', () => {
    expect(USFM_BOOKS).toHaveLength(66);
    expect(USFM_BOOKS[0]).toBe('GEN');
    expect(USFM_BOOKS[38]).toBe('MAL');
    expect(USFM_BOOKS[39]).toBe('MAT');
    expect(USFM_BOOKS[65]).toBe('REV');
  });

  it('parses single-verse and verse-range canonical IDs', () => {
    expect(parseCanonicalId('1CO/6/9')).toEqual({
      id: '1CO/6/9',
      book: '1CO',
      chapter: 6,
      verseStart: 9,
    });

    expect(parseCanonicalId('GEN/19/1-11')).toEqual({
      id: 'GEN/19/1-11',
      book: 'GEN',
      chapter: 19,
      verseStart: 1,
      verseEnd: 11,
    });
  });

  it('rejects non-USFM codes, chapter 0, verse 0, and inverted or equal ranges', () => {
    expect(() => parseCanonicalId('Gen/19/1-11')).toThrow();
    expect(() => parseCanonicalId('1Cor/6/9')).toThrow();
    expect(() => parseCanonicalId('TOB/1/1')).toThrow();
    expect(() => parseCanonicalId('GEN/0/1')).toThrow();
    expect(() => parseCanonicalId('GEN/1/0')).toThrow();
    expect(() => parseCanonicalId('GEN/19/11-1')).toThrow();
    expect(() => parseCanonicalId('GEN/19/5-5')).toThrow();
    expect(() => parseCanonicalId('1CO/6')).toThrow();
  });

  it('converts bidirectionally between canonical ID and route slug', () => {
    expect(canonicalIdToSlug('1CO/6/9')).toBe('1co-6-9');
    expect(canonicalIdToSlug('GEN/19/1-11')).toBe('gen-19-1-11');

    expect(slugToCanonicalId('1co-6-9')).toBe('1CO/6/9');
    expect(slugToCanonicalId('gen-19-1-11')).toBe('GEN/19/1-11');
  });

  it('rejects invalid slugs when converting back to canonical ID', () => {
    expect(() => slugToCanonicalId('gen-19-11-1')).toThrow();
    expect(() => slugToCanonicalId('invalid-1-1')).toThrow();
    expect(() => slugToCanonicalId('1co-6')).toThrow();
  });

  it('formats canonical IDs in PT-BR', () => {
    expect(formatCanonicalPtBr('1CO/6/9')).toBe('1 Coríntios 6:9');
    expect(formatCanonicalPtBr('GEN/19/1-11')).toBe('Gênesis 19:1-11');
    expect(formatCanonicalPtBr('EZK/16/49')).toBe('Ezequiel 16:49');
  });

  it('sorts canonical IDs in biblical USFM 3.0 order', () => {
    const unsorted = ['1CO/6/9', 'EZK/16/49', 'GEN/19/1-11', 'GEN/19/1', '1CO/6/10'];
    const sorted = [...unsorted].sort(compareCanonicalIds);
    expect(sorted).toEqual([
      'GEN/19/1',
      'GEN/19/1-11',
      'EZK/16/49',
      '1CO/6/9',
      '1CO/6/10',
    ]);
  });
});
