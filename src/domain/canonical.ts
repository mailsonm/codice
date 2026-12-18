/**
 * Ordered list of the 66 canonical biblical books in USFM 3.0 standard format.
 */
export const USFM_BOOKS = [
  'GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT',
  '1SA', '2SA', '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH',
  'EST', 'JOB', 'PSA', 'PRO', 'ECC', 'SNG', 'ISA', 'JER',
  'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO', 'OBA', 'JON',
  'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL',
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO',
  'GAL', 'EPH', 'PHP', 'COL', '1TH', '2TH', '1TI', '2TI',
  'TIT', 'PHM', 'HEB', 'JAS', '1PE', '2PE', '1JN', '2JN',
  '3JN', 'JUD', 'REV',
] as const;

export type UsfmBookCode = (typeof USFM_BOOKS)[number];

export interface ParsedCanonicalId {
  id: string;
  book: UsfmBookCode;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
}

const BOOK_INDEX = new Map<string, number>(
  USFM_BOOKS.map((code, index) => [code, index]),
);

const BOOK_NAMES_PT_BR: Record<UsfmBookCode, string> = {
  GEN: 'Gênesis',
  EXO: 'Êxodo',
  LEV: 'Levítico',
  NUM: 'Números',
  DEU: 'Deuteronômio',
  JOS: 'Josué',
  JDG: 'Juízes',
  RUT: 'Rute',
  '1SA': '1 Samuel',
  '2SA': '2 Samuel',
  '1KI': '1 Reis',
  '2KI': '2 Reis',
  '1CH': '1 Crônicas',
  '2CH': '2 Crônicas',
  EZR: 'Esdras',
  NEH: 'Neemias',
  EST: 'Ester',
  JOB: 'Jó',
  PSA: 'Salmos',
  PRO: 'Provérbios',
  ECC: 'Eclesiastes',
  SNG: 'Cântico dos Cânticos',
  ISA: 'Isaías',
  JER: 'Jeremias',
  LAM: 'Lamentações',
  EZK: 'Ezequiel',
  DAN: 'Daniel',
  HOS: 'Oseias',
  JOL: 'Joel',
  AMO: 'Amós',
  OBA: 'Obadias',
  JON: 'Jonas',
  MIC: 'Miqueias',
  NAM: 'Naum',
  HAB: 'Habacuque',
  ZEP: 'Sofonias',
  HAG: 'Ageu',
  ZEC: 'Zacarias',
  MAL: 'Malaquias',
  MAT: 'Mateus',
  MRK: 'Marcos',
  LUK: 'Lucas',
  JHN: 'João',
  ACT: 'Atos',
  ROM: 'Romanos',
  '1CO': '1 Coríntios',
  '2CO': '2 Coríntios',
  GAL: 'Gálatas',
  EPH: 'Efésios',
  PHP: 'Filipenses',
  COL: 'Colossenses',
  '1TH': '1 Tessalonicenses',
  '2TH': '2 Tessalonicenses',
  '1TI': '1 Timóteo',
  '2TI': '2 Timóteo',
  TIT: 'Tito',
  PHM: 'Filemom',
  HEB: 'Hebreus',
  JAS: 'Tiago',
  '1PE': '1 Pedro',
  '2PE': '2 Pedro',
  '1JN': '1 João',
  '2JN': '2 João',
  '3JN': '3 João',
  JUD: 'Judas',
  REV: 'Apocalipse',
};

const CANONICAL_ID_PATTERN = /^([1-3]?[A-Z]{2,3})\/(\d+)\/(\d+)(?:-(\d+))?$/;
const SLUG_PATTERN = /^([1-3]?[a-z]{2,3})-(\d+)-(\d+)(?:-(\d+))?$/;

function parsePositiveInt(raw: string, label: string, fullId: string): number {
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1 || String(num) !== raw) {
    throw new Error(`Invalid ${label} "${raw}" in canonical ID "${fullId}".`);
  }
  return num;
}

/**
 * Parses and validates a USFM 3.0 canonical passage ID (e.g. "1CO/6/9" or "GEN/19/1-11").
 */
export function parseCanonicalId(raw: string): ParsedCanonicalId {
  const match = CANONICAL_ID_PATTERN.exec(raw);
  if (!match) {
    throw new Error(`Invalid canonical ID format: "${raw}".`);
  }

  const bookRaw = match[1]!;
  const chapterRaw = match[2]!;
  const verseStartRaw = match[3]!;
  const verseEndRaw = match[4];

  if (!BOOK_INDEX.has(bookRaw)) {
    throw new Error(`Unknown USFM 3.0 book code "${bookRaw}" in "${raw}".`);
  }

  const book = bookRaw as UsfmBookCode;
  const chapter = parsePositiveInt(chapterRaw, 'chapter', raw);
  const verseStart = parsePositiveInt(verseStartRaw, 'verseStart', raw);

  if (verseEndRaw !== undefined) {
    const verseEnd = parsePositiveInt(verseEndRaw, 'verseEnd', raw);
    if (verseEnd <= verseStart) {
      throw new Error(
        `Inverted or empty verse range in canonical ID "${raw}": ${verseStart}-${verseEnd}.`,
      );
    }
    return { id: raw, book, chapter, verseStart, verseEnd };
  }

  return { id: raw, book, chapter, verseStart };
}

/**
 * Formats a canonical ID into a human-readable PT-BR reference (e.g. "1 Coríntios 6:9").
 */
export function formatCanonicalPtBr(id: string): string {
  const parsed = parseCanonicalId(id);
  const bookName = BOOK_NAMES_PT_BR[parsed.book];
  const verses =
    parsed.verseEnd !== undefined
      ? `${parsed.verseStart}-${parsed.verseEnd}`
      : `${parsed.verseStart}`;
  return `${bookName} ${parsed.chapter}:${verses}`;
}

/**
 * Converts a canonical ID ("1CO/6/9") to a lowercase route slug ("1co-6-9").
 */
export function canonicalIdToSlug(id: string): string {
  const parsed = parseCanonicalId(id);
  const base = `${parsed.book.toLowerCase()}-${parsed.chapter}-${parsed.verseStart}`;
  return parsed.verseEnd !== undefined ? `${base}-${parsed.verseEnd}` : base;
}

/**
 * Converts a lowercase route slug ("1co-6-9") back to a validated canonical ID ("1CO/6/9").
 */
export function slugToCanonicalId(slug: string): string {
  const match = SLUG_PATTERN.exec(slug);
  if (!match) {
    throw new Error(`Invalid canonical slug format: "${slug}".`);
  }

  const book = match[1]!.toUpperCase();
  const chapter = match[2]!;
  const verseStart = match[3]!;
  const verseEnd = match[4];

  const candidate =
    verseEnd !== undefined
      ? `${book}/${chapter}/${verseStart}-${verseEnd}`
      : `${book}/${chapter}/${verseStart}`;

  return parseCanonicalId(candidate).id;
}

/**
 * Comparator for sorting canonical IDs in standard USFM 3.0 biblical order.
 */
export function compareCanonicalIds(a: string, b: string): number {
  const parsedA = parseCanonicalId(a);
  const parsedB = parseCanonicalId(b);

  const bookDiff =
    (BOOK_INDEX.get(parsedA.book) ?? 0) - (BOOK_INDEX.get(parsedB.book) ?? 0);
  if (bookDiff !== 0) return bookDiff;

  if (parsedA.chapter !== parsedB.chapter) {
    return parsedA.chapter - parsedB.chapter;
  }

  if (parsedA.verseStart !== parsedB.verseStart) {
    return parsedA.verseStart - parsedB.verseStart;
  }

  const endA = parsedA.verseEnd ?? parsedA.verseStart;
  const endB = parsedB.verseEnd ?? parsedB.verseStart;
  return endA - endB;
}
