import { describe, expect, it } from 'vitest';
import { validateCorpusIntegrity } from '../src/domain/integrity.js';
import { ChapterSchema } from '../src/domain/schemas.js';
import {
  findChapterContextForPassage,
  getAdjacentChapters,
  groupChaptersByBook,
  toRoman,
} from '../src/lib/presentation.js';

function makeValidChapter() {
  return {
    slug: 'phm-1',
    book: 'PHM',
    chapter: 1,
    bookTitlePtBr: 'Filemom',
    title: 'Carta a Filemom (Completa)',
    language: 'grego' as const,
    sourceEdition: 'SR GNT' as const,
    intro: 'Carta breve em que Paulo intercede pelo escravo Onésimo junto a Filemom.',
    traditionalEdition: 'Almeida Clássica (1911)' as const,
    verses: [
      {
        number: 1,
        originalText: 'Παῦλος δέσμιος Χριστοῦ Ἰησοῦ',
        transliterationPtBr: 'Paulos desmios Christou Iēsou',
        directTranslation: 'Paulo, prisioneiro de Cristo Jesus.',
        traditionalText: 'Paulo, prisioneiro de Jesus Cristo.',
      },
      {
        number: 2,
        originalText: 'καὶ Ἀπφίᾳ τῇ ἀδελφῇ',
        transliterationPtBr: 'kai Apphia tē adelphē',
        directTranslation: 'e a Áfia, a irmã.',
        traditionalText: 'e à nossa amada Áfia.',
        criticalStudyId: 'PHM/1/15-16',
      },
    ],
    bibliography: [{ sourceId: 'sr-gnt-2023', locator: 'Phlm 1:1-2' }],
  };
}

describe('ChapterSchema & continuous reading integrity', () => {
  it('accepts a valid sequential chapter', () => {
    expect(ChapterSchema.parse(makeValidChapter()).verses).toHaveLength(2);
  });

  it('rejects non-sequential verse numbering', () => {
    const gap = makeValidChapter();
    gap.verses[1]!.number = 3;
    expect(() => ChapterSchema.parse(gap)).toThrow(/sequential verse/i);
  });

  it('rejects incompatible language and sourceEdition pairing', () => {
    const bad = makeValidChapter();
    // @ts-expect-error testing runtime rejection
    bad.sourceEdition = 'WLC/OSHB';
    expect(() => ChapterSchema.parse(bad)).toThrow(/SR GNT/);
  });

  it('rejects unknown criticalStudyId in validateCorpusIntegrity', () => {
    const chapter = ChapterSchema.parse(makeValidChapter());
    expect(() =>
      validateCorpusIntegrity({
        bibliography: [
          {
            id: 'sr-gnt-2023',
            authors: ['Alan Bunning'],
            title: 'Statistical Restoration GNT',
            year: 2023,
            type: 'primary-edition',
          },
        ],
        dossiers: [],
        passages: [],
        glossary: [],
        chapters: [chapter],
      }),
    ).toThrow(/unknown criticalStudyId/);
  });
});

describe('Presentation helpers (toRoman & groupChaptersByBook)', () => {
  it('converts positive integers to Roman numerals', () => {
    expect(toRoman(1)).toBe('I');
    expect(toRoman(4)).toBe('IV');
    expect(toRoman(9)).toBe('IX');
    expect(toRoman(12)).toBe('XII');
    expect(toRoman(0)).toBe('0');
  });

  it('groups chapters by book in numeric order and sums totalVerses', () => {
    const gen2 = ChapterSchema.parse({
      ...makeValidChapter(),
      slug: 'gen-2',
      book: 'GEN',
      chapter: 2,
      bookTitlePtBr: 'Gênesis',
      title: 'Gênesis 2',
      language: 'hebraico',
      sourceEdition: 'WLC/OSHB',
      verses: [
        {
          number: 1,
          originalText: 'וַיְכֻלּוּ',
          transliterationPtBr: 'vayechulu',
          directTranslation: 'Foram concluídos.',
          traditionalText: 'Foram acabados.',
        },
      ],
    });
    const gen1 = ChapterSchema.parse({
      ...gen2,
      slug: 'gen-1',
      chapter: 1,
      title: 'Gênesis 1',
      verses: [
        gen2.verses[0]!,
        { ...gen2.verses[0]!, number: 2 },
      ],
    });
    const phm1 = ChapterSchema.parse(makeValidChapter());

    const groups = groupChaptersByBook([gen2, gen1, phm1]);
    expect(groups).toHaveLength(2);
    expect(groups[0]?.book).toBe('GEN');
    expect(groups[0]?.chapters.map((c) => c.chapter)).toEqual([1, 2]);
    expect(groups[0]?.totalVerses).toBe(3);
    expect(groups[1]?.book).toBe('PHM');
    expect(groups[1]?.totalVerses).toBe(2);
  });

  it('finds chapter context for a linked passage and returns null when unlinked', () => {
    const phm1 = ChapterSchema.parse(makeValidChapter());
    expect(findChapterContextForPassage('PHM/1/15-16', [phm1])).toEqual({
      chapterSlug: 'phm-1',
      bookTitlePtBr: 'Filemom',
      chapterNumber: 1,
      verseNumber: 2,
    });
    expect(findChapterContextForPassage('GEN/1/1-2', [phm1])).toBeNull();
  });

  it('resolves adjacent chapters within the same book', () => {
    const gen1 = ChapterSchema.parse({
      ...makeValidChapter(),
      slug: 'gen-1',
      book: 'GEN',
      chapter: 1,
      bookTitlePtBr: 'Gênesis',
      title: 'Gênesis 1',
      language: 'hebraico',
      sourceEdition: 'WLC/OSHB',
    });
    const gen2 = ChapterSchema.parse({
      ...gen1,
      slug: 'gen-2',
      chapter: 2,
      title: 'Gênesis 2',
    });
    const phm1 = ChapterSchema.parse(makeValidChapter());
    const all = [gen2, gen1, phm1];

    const first = getAdjacentChapters(gen1, all);
    expect(first.prev).toBeNull();
    expect(first.next?.slug).toBe('gen-2');
    expect(first.bookChapters.map((c) => c.chapter)).toEqual([1, 2]);

    const second = getAdjacentChapters(gen2, all);
    expect(second.prev?.slug).toBe('gen-1');
    expect(second.next).toBeNull();

    const single = getAdjacentChapters(phm1, all);
    expect(single.prev).toBeNull();
    expect(single.next).toBeNull();
    expect(single.bookChapters).toHaveLength(1);
  });
});
