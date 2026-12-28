import type { BibliographyRef, BibliographySource, Chapter, Language } from '../domain/schemas.js';

export interface LanguageMeta {
  isRtl: boolean;
  langCode: 'he' | 'arc' | 'el';
  scriptClass: 'script-hebrew' | 'script-greek';
}

export interface BookChapterGroup {
  book: string;
  bookTitlePtBr: string;
  language: Language;
  sourceEdition: Chapter['sourceEdition'];
  chapters: Chapter[];
  totalVerses: number;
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

const ROMAN_NUMERALS: Array<[number, string]> = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

export function toRoman(num: number): string {
  if (!Number.isInteger(num) || num <= 0 || num > 3999) {
    return String(num);
  }
  let remaining = num;
  let result = '';
  for (const [value, symbol] of ROMAN_NUMERALS) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }
  return result;
}

export function groupChaptersByBook(chapters: Chapter[]): BookChapterGroup[] {
  const groups = new Map<string, BookChapterGroup>();
  for (const chapter of chapters) {
    const existing = groups.get(chapter.book);
    if (existing) {
      existing.chapters.push(chapter);
      existing.totalVerses += chapter.verses.length;
    } else {
      groups.set(chapter.book, {
        book: chapter.book,
        bookTitlePtBr: chapter.bookTitlePtBr,
        language: chapter.language,
        sourceEdition: chapter.sourceEdition,
        chapters: [chapter],
        totalVerses: chapter.verses.length,
      });
    }
  }
  for (const group of groups.values()) {
    group.chapters.sort((a, b) => a.chapter - b.chapter);
  }
  return Array.from(groups.values());
}

export interface ChapterPassageContext {
  chapterSlug: string;
  bookTitlePtBr: string;
  chapterNumber: number;
  verseNumber: number;
}

export function findChapterContextForPassage(
  passageId: string,
  chapters: Chapter[],
): ChapterPassageContext | null {
  for (const chapter of chapters) {
    const match = chapter.verses.find((v) => v.criticalStudyId === passageId);
    if (match) {
      return {
        chapterSlug: chapter.slug,
        bookTitlePtBr: chapter.bookTitlePtBr,
        chapterNumber: chapter.chapter,
        verseNumber: match.number,
      };
    }
  }
  return null;
}

export interface AdjacentChapters {
  prev: Chapter | null;
  next: Chapter | null;
  bookChapters: Chapter[];
}

export function getAdjacentChapters(
  current: Chapter,
  chapters: Chapter[],
): AdjacentChapters {
  const bookChapters = chapters
    .filter((c) => c.book === current.book)
    .sort((a, b) => a.chapter - b.chapter);
  const idx = bookChapters.findIndex((c) => c.slug === current.slug);
  return {
    prev: idx > 0 ? (bookChapters[idx - 1] ?? null) : null,
    next: idx >= 0 && idx < bookChapters.length - 1 ? (bookChapters[idx + 1] ?? null) : null,
    bookChapters,
  };
}
