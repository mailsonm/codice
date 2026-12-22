import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { compareCanonicalIds } from '../domain/canonical.js';
import { validateCorpusIntegrity } from '../domain/integrity.js';
import {
  BibliographySourceSchema,
  ChapterSchema,
  DossierSchema,
  GlossaryEntrySchema,
  PassageSchema,
  type BibliographySource,
  type Chapter,
  type Dossier,
  type GlossaryEntry,
  type Passage,
} from '../domain/schemas.js';

export interface ValidatedCorpus {
  bibliography: BibliographySource[];
  dossiers: Dossier[];
  passages: Passage[];
  glossary: GlossaryEntry[];
  chapters: Chapter[];
  sourceMap: Map<string, BibliographySource>;
  dossierMap: Map<string, Dossier>;
  passageMap: Map<string, Passage>;
  glossaryMap: Map<string, GlossaryEntry>;
  chapterMap: Map<string, Chapter>;
}

function readJsonFile(filePath: string): unknown {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as unknown;
}

function loadJsonDirectory<T>(
  dirPath: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
): T[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  const files = fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith('.json'))
    .sort();

  return files.map((file) => {
    const fullPath = path.join(dirPath, file);
    const data = readJsonFile(fullPath);
    return schema.parse(data);
  });
}

const corpusCache = new Map<string, ValidatedCorpus>();

export function clearCorpusCache(): void {
  corpusCache.clear();
}

/**
 * Loads all JSON content from `src/content/**`, validates every record against
 * Zod schemas, enforces cross-file integrity invariants, and returns sorted maps.
 * Results are memoized per resolved `contentRoot`.
 */
export function loadValidatedCorpus(
  contentRoot = path.resolve(process.cwd(), 'src/content'),
): ValidatedCorpus {
  const resolvedRoot = path.resolve(contentRoot);
  const cached = corpusCache.get(resolvedRoot);
  if (cached) {
    return cached;
  }

  const bibliographyPath = path.join(resolvedRoot, 'bibliography.json');
  if (!fs.existsSync(bibliographyPath)) {
    throw new Error(`Missing required bibliography file: ${bibliographyPath}`);
  }

  const bibliography = z
    .array(BibliographySourceSchema)
    .parse(readJsonFile(bibliographyPath));

  const dossiers = loadJsonDirectory(
    path.join(resolvedRoot, 'dossiers'),
    DossierSchema,
  ).sort((a, b) => a.order - b.order);

  const passages = loadJsonDirectory(
    path.join(resolvedRoot, 'passages'),
    PassageSchema,
  ).sort((a, b) => compareCanonicalIds(a.id, b.id));

  const glossary = loadJsonDirectory(
    path.join(resolvedRoot, 'glossary'),
    GlossaryEntrySchema,
  ).sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'));

  const chapters = loadJsonDirectory(
    path.join(resolvedRoot, 'chapters'),
    ChapterSchema,
  ).sort((a, b) => compareCanonicalIds(`${a.book}/${a.chapter}/1`, `${b.book}/${b.chapter}/1`));

  validateCorpusIntegrity({ bibliography, dossiers, passages, glossary, chapters });

  const corpus: ValidatedCorpus = {
    bibliography,
    dossiers,
    passages,
    glossary,
    chapters,
    sourceMap: new Map(bibliography.map((s) => [s.id, s])),
    dossierMap: new Map(dossiers.map((d) => [d.slug, d])),
    passageMap: new Map(passages.map((p) => [p.id, p])),
    glossaryMap: new Map(glossary.map((g) => [g.slug, g])),
    chapterMap: new Map(chapters.map((c) => [c.slug, c])),
  };

  corpusCache.set(resolvedRoot, corpus);
  return corpus;
}
