import type {
  BibliographyRef,
  BibliographySource,
  Chapter,
  Dossier,
  GlossaryEntry,
  Passage,
} from './schemas.js';

export interface CorpusInput {
  bibliography: BibliographySource[];
  dossiers: Dossier[];
  passages: Passage[];
  glossary: GlossaryEntry[];
  chapters?: Chapter[];
}

function indexUnique<T>(
  items: T[],
  getKey: (item: T) => string,
  kind: string,
  errors: string[],
): Map<string, T> {
  const map = new Map<string, T>();
  for (const item of items) {
    const key = getKey(item);
    if (map.has(key)) {
      errors.push(`Duplicate ${kind} identifier "${key}".`);
    } else {
      map.set(key, item);
    }
  }
  return map;
}

function checkBibliographyRefs(
  refs: BibliographyRef[],
  sourceIds: Map<string, BibliographySource>,
  context: string,
  errors: string[],
): void {
  for (const ref of refs) {
    if (!sourceIds.has(ref.sourceId)) {
      errors.push(
        `${context} references unknown bibliography sourceId "${ref.sourceId}".`,
      );
    }
  }
}

function validateDossierPassageLinks(
  dossiers: Dossier[],
  passageMap: Map<string, Passage>,
  dossierMap: Map<string, Dossier>,
  errors: string[],
): void {
  for (const dossier of dossiers) {
    for (const passageId of dossier.passageIds) {
      const passage = passageMap.get(passageId);
      if (!passage) {
        errors.push(
          `Dossier "${dossier.slug}" references unknown passage "${passageId}".`,
        );
      } else if (!passage.dossierSlugs.includes(dossier.slug)) {
        errors.push(
          `Dossier "${dossier.slug}" lists "${passageId}", but passage.dossierSlugs does not include "${dossier.slug}".`,
        );
      }
    }
  }

  for (const passage of passageMap.values()) {
    for (const slug of passage.dossierSlugs) {
      const dossier = dossierMap.get(slug);
      if (!dossier) {
        errors.push(
          `Passage "${passage.id}" references unknown dossierSlug "${slug}".`,
        );
      } else if (!dossier.passageIds.includes(passage.id)) {
        errors.push(
          `Passage "${passage.id}" lists dossier "${slug}", but dossier.passageIds does not include "${passage.id}".`,
        );
      }
    }
  }
}

function validatePassage(
  passage: Passage,
  passageMap: Map<string, Passage>,
  glossaryMap: Map<string, GlossaryEntry>,
  sourceMap: Map<string, BibliographySource>,
  errors: string[],
): void {
  checkBibliographyRefs(
    passage.bibliography,
    sourceMap,
    `Passage "${passage.id}"`,
    errors,
  );

  for (const ref of passage.companionRefs) {
    if (ref === passage.id) {
      errors.push(
        `Passage "${passage.id}" has self-referential companionRefs entry "${ref}".`,
      );
    } else if (!passageMap.has(ref)) {
      errors.push(
        `Passage "${passage.id}" companionRefs points to missing passage "${ref}".`,
      );
    }
  }

  const seenTermIds = new Set<string>();
  let hasTermDivergence = false;

  for (const term of passage.keyTerms) {
    if (seenTermIds.has(term.id)) {
      errors.push(`Passage "${passage.id}" has duplicate keyTerm id "${term.id}".`);
    }
    seenTermIds.add(term.id);

    if (!passage.directTranslation.includes(term.surfacePtBr)) {
      errors.push(
        `Passage "${passage.id}" keyTerm "${term.id}" surfacePtBr ("${term.surfacePtBr}") is absent from directTranslation.`,
      );
    }

    if (term.divergences && term.divergences.trim().length > 0) {
      hasTermDivergence = true;
    }

    if (term.glossarySlug) {
      const entry = glossaryMap.get(term.glossarySlug);
      if (!entry) {
        errors.push(
          `Passage "${passage.id}" keyTerm "${term.id}" references unknown glossarySlug "${term.glossarySlug}".`,
        );
      } else if (!entry.relatedPassages.includes(passage.id)) {
        errors.push(
          `Passage "${passage.id}" keyTerm "${term.id}" links to glossary "${term.glossarySlug}", but glossary.relatedPassages does not include "${passage.id}".`,
        );
      }
    }

    checkBibliographyRefs(
      term.bibliography,
      sourceMap,
      `Passage "${passage.id}" keyTerm "${term.id}"`,
      errors,
    );
  }

  if (passage.consensusLevel === 'debate-ativo') {
    const hasPassageDivergence =
      Boolean(passage.divergences && passage.divergences.trim().length > 0);
    if (!hasPassageDivergence && !hasTermDivergence) {
      errors.push(
        `Passage "${passage.id}" has consensusLevel "debate-ativo" but lacks documented divergences.`,
      );
    }
  }

  if (
    passage.editorialStatus === 'scholar-reviewed' &&
    passage.reviewers.length === 0
  ) {
    errors.push(
      `Passage "${passage.id}" has editorialStatus "scholar-reviewed" but lists no reviewers.`,
    );
  }
}

/**
 * Validates cross-file referential and editorial integrity across the entire corpus.
 * Throws an Error summarizing all violations if any invariant fails.
 */
export function validateCorpusIntegrity(corpus: CorpusInput): void {
  const errors: string[] = [];

  const sourceMap = indexUnique(
    corpus.bibliography,
    (s) => s.id,
    'bibliography source',
    errors,
  );
  const dossierMap = indexUnique(
    corpus.dossiers,
    (d) => d.slug,
    'dossier',
    errors,
  );
  const passageMap = indexUnique(
    corpus.passages,
    (p) => p.id,
    'passage',
    errors,
  );
  const glossaryMap = indexUnique(
    corpus.glossary,
    (g) => g.slug,
    'glossary entry',
    errors,
  );

  validateDossierPassageLinks(corpus.dossiers, passageMap, dossierMap, errors);

  for (const passage of corpus.passages) {
    validatePassage(passage, passageMap, glossaryMap, sourceMap, errors);
  }

  for (const entry of corpus.glossary) {
    checkBibliographyRefs(
      entry.bibliography,
      sourceMap,
      `Glossary "${entry.slug}"`,
      errors,
    );
    for (const ref of entry.relatedPassages) {
      if (!passageMap.has(ref)) {
        errors.push(
          `Glossary "${entry.slug}" relatedPassages references missing passage "${ref}".`,
        );
      }
    }
    if (
      entry.editorialStatus === 'scholar-reviewed' &&
      entry.reviewers.length === 0
    ) {
      errors.push(
        `Glossary "${entry.slug}" has editorialStatus "scholar-reviewed" but lists no reviewers.`,
      );
    }
  }

  if (corpus.chapters) {
    indexUnique(corpus.chapters, (c) => c.slug, 'chapter', errors);
    for (const chapter of corpus.chapters) {
      checkBibliographyRefs(
        chapter.bibliography,
        sourceMap,
        `Chapter "${chapter.slug}"`,
        errors,
      );
      chapter.verses.forEach((verse, idx) => {
        if (verse.number !== idx + 1) {
          errors.push(
            `Chapter "${chapter.slug}" expected sequential verse ${idx + 1}, got ${verse.number}.`,
          );
        }
        if (verse.criticalStudyId && !passageMap.has(verse.criticalStudyId)) {
          errors.push(
            `Chapter "${chapter.slug}" verse ${verse.number} references unknown criticalStudyId "${verse.criticalStudyId}".`,
          );
        }
      });
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Corpus integrity check failed (${errors.length} error(s)):\n- ${errors.join('\n- ')}`,
    );
  }
}
