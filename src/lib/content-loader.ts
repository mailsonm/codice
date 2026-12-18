import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { compareCanonicalIds } from '../domain/canonical.js';
import { validateCorpusIntegrity } from '../domain/integrity.js';
import {
  BibliographySourceSchema,
  DossierSchema,
  GlossaryEntrySchema,
  PassageSchema,
  type BibliographySource,
  type Dossier,
  type GlossaryEntry,
  type Passage,
} from '../domain/schemas.js';

export interface ValidatedCorpus {
  bibliography: BibliographySource[];
  dossiers: Dossier[];
  passages: Passage[];
  glossary: GlossaryEntry[];
  sourceMap: Map<string, BibliographySource>;
  dossierMap: Map<string, Dossier>;
  passageMap: Map<string, Passage>;
  glossaryMap: Map<string, GlossaryEntry>;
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

/**
 * Loads all JSON content from `src/content/**`, validates every record against
 * Zod schemas, enforces cross-file integrity invariants, and returns sorted maps.
 */
export function loadValidatedCorpus(
  contentRoot = path.resolve(process.cwd(), 'src/content'),
): ValidatedCorpus {
  const bibliographyPath = path.join(contentRoot, 'bibliography.json');
  if (!fs.existsSync(bibliographyPath)) {
    throw new Error(`Missing required bibliography file: ${bibliographyPath}`);
  }

  const bibliography = z
    .array(BibliographySourceSchema)
    .parse(readJsonFile(bibliographyPath));

  const dossiers = loadJsonDirectory(
    path.join(contentRoot, 'dossiers'),
    DossierSchema,
  ).sort((a, b) => a.order - b.order);

  const passages = loadJsonDirectory(
    path.join(contentRoot, 'passages'),
    PassageSchema,
  ).sort((a, b) => compareCanonicalIds(a.id, b.id));

  const glossary = loadJsonDirectory(
    path.join(contentRoot, 'glossary'),
    GlossaryEntrySchema,
  ).sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'));

  validateCorpusIntegrity({ bibliography, dossiers, passages, glossary });

  return {
    bibliography,
    dossiers,
    passages,
    glossary,
    sourceMap: new Map(bibliography.map((s) => [s.id, s])),
    dossierMap: new Map(dossiers.map((d) => [d.slug, d])),
    passageMap: new Map(passages.map((p) => [p.id, p])),
    glossaryMap: new Map(glossary.map((g) => [g.slug, g])),
  };
}
