import { z } from 'zod';
import { parseCanonicalId } from './canonical.js';
import { assertSafePlainText } from './sanitize.js';

function safePlainText(minLength = 1) {
  return z
    .string()
    .min(minLength)
    .superRefine((value, ctx) => {
      try {
        assertSafePlainText(value, ctx.path.join('.') || 'text');
      } catch (error) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            error instanceof Error ? error.message : 'Unsafe plain-text value.',
        });
      }
    });
}

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;
}

export const SlugSchema = z.string().regex(/^[a-z0-9-]+$/);

export const CanonicalIdSchema = z.string().superRefine((value, ctx) => {
  try {
    parseCanonicalId(value);
  } catch (error) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        error instanceof Error ? error.message : `Invalid canonical ID "${value}".`,
    });
  }
});

export const LanguageSchema = z.enum(['hebraico', 'aramaico', 'grego']);
export const ConsensusLevelSchema = z.enum([
  'consenso-amplo',
  'leitura-majoritaria',
  'debate-ativo',
]);
export const EditorialStatusSchema = z.enum([
  'curated-bibliography',
  'scholar-reviewed',
]);

export const BibliographySourceSchema = z.object({
  id: SlugSchema,
  authors: z.array(safePlainText(1)).min(1),
  title: safePlainText(2),
  year: z.number().int().min(1500).max(2100),
  publisher: safePlainText(1).optional(),
  type: z.enum(['lexicon', 'book', 'article', 'commentary', 'primary-edition']),
  identifier: safePlainText(1).optional(),
});

export const BibliographyRefSchema = z.object({
  sourceId: SlugSchema,
  locator: safePlainText(1).optional(),
});

export const CriticalCitationSchema = z.object({
  sourceEdition: z.enum([
    'NVI',
    'ARA',
    'NTLH',
    'NAA',
    'ARC',
    'ACF',
    'RSV',
    'Outras',
  ]),
  editionYear: z.number().int().optional(),
  quotedFragment: safePlainText(1)
    .refine((val) => val.length <= 180, {
      message: 'CriticalCitation quotedFragment must be <= 180 characters.',
    })
    .refine((val) => countWords(val) <= 25, {
      message: 'CriticalCitation quotedFragment must be <= 25 words.',
    }),
  attribution: safePlainText(3),
  analyticalNote: safePlainText(10),
});

export const KeyTermSchema = z.object({
  id: SlugSchema,
  surfacePtBr: safePlainText(1),
  originalScript: safePlainText(1),
  transliteration: safePlainText(1),
  language: LanguageSchema,
  literalMeaning: safePlainText(2),
  philologicalFacts: safePlainText(10),
  scholarlyAnalysis: safePlainText(10),
  divergences: safePlainText(1).optional(),
  glossarySlug: SlugSchema.optional(),
  bibliography: z.array(BibliographyRefSchema).min(1),
});

export const ReviewerSchema = z.object({
  name: safePlainText(2),
  affiliation: safePlainText(2),
  credentials: safePlainText(2),
  reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Reviewer reviewedAt must use YYYY-MM-DD format.',
  }),
});

export const PassageSchema = z
  .object({
    id: CanonicalIdSchema,
    dossierSlugs: z.array(SlugSchema).min(1),
    bookTitlePtBr: safePlainText(1),
    referenceLabel: safePlainText(1),
    language: LanguageSchema,
    sourceEdition: z.enum(['WLC/OSHB', 'SR GNT']),
    originalText: safePlainText(1),
    transliterationPtBr: safePlainText(1),
    directTranslation: safePlainText(5),
    traditionalBaseline: z.object({
      edition: z.literal('Almeida Clássica (1911)'),
      text: safePlainText(1),
    }),
    comparisonSummary: safePlainText(10),
    historicalContext: safePlainText(20),
    consensusLevel: ConsensusLevelSchema,
    divergences: safePlainText(1).optional(),
    editorialStatus: EditorialStatusSchema,
    reviewers: z.array(ReviewerSchema).default([]),
    companionRefs: z.array(CanonicalIdSchema).default([]),
    criticalCitations: z.array(CriticalCitationSchema).default([]),
    keyTerms: z.array(KeyTermSchema).min(1),
    bibliography: z.array(BibliographyRefSchema).min(1),
  })
  .superRefine((passage, ctx) => {
    if (passage.language === 'grego' && passage.sourceEdition !== 'SR GNT') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['sourceEdition'],
        message: 'Greek passages must use sourceEdition "SR GNT".',
      });
    }
    if (
      (passage.language === 'hebraico' || passage.language === 'aramaico') &&
      passage.sourceEdition !== 'WLC/OSHB'
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['sourceEdition'],
        message: 'Hebrew/Aramaic passages must use sourceEdition "WLC/OSHB".',
      });
    }
    if (
      passage.editorialStatus === 'scholar-reviewed' &&
      passage.reviewers.length === 0
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['reviewers'],
        message:
          'Passages marked "scholar-reviewed" must list at least one reviewer.',
      });
    }
  });

export const DossierSchema = z.object({
  slug: SlugSchema,
  order: z.number().int().min(1),
  title: safePlainText(2),
  subtitle: safePlainText(2),
  summary: safePlainText(10),
  passageIds: z.array(CanonicalIdSchema).min(1),
});

export const GlossaryEntrySchema = z
  .object({
    slug: SlugSchema,
    term: safePlainText(1),
    originalScript: safePlainText(1),
    transliteration: safePlainText(1),
    language: LanguageSchema,
    traditionalRendering: safePlainText(1),
    directSense: safePlainText(2),
    philologicalFacts: safePlainText(10),
    misconceptionHistory: safePlainText(10),
    consensusLevel: ConsensusLevelSchema,
    editorialStatus: EditorialStatusSchema,
    reviewers: z.array(ReviewerSchema).default([]),
    relatedPassages: z.array(CanonicalIdSchema).min(1),
    bibliography: z.array(BibliographyRefSchema).min(1),
  })
  .superRefine((entry, ctx) => {
    if (
      entry.editorialStatus === 'scholar-reviewed' &&
      entry.reviewers.length === 0
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['reviewers'],
        message:
          'Glossary entries marked "scholar-reviewed" must list at least one reviewer.',
      });
    }
  });

export const ChapterVerseSchema = z.object({
  number: z.number().int().min(1),
  originalText: safePlainText(1),
  transliterationPtBr: safePlainText(1),
  directTranslation: safePlainText(1),
  traditionalText: safePlainText(1),
  criticalStudyId: CanonicalIdSchema.optional(),
});

export const ChapterSchema = z
  .object({
    slug: SlugSchema,
    book: z.string().regex(/^[1-3]?[A-Z]{2,3}$/),
    chapter: z.number().int().min(1),
    bookTitlePtBr: safePlainText(1),
    title: safePlainText(2),
    language: LanguageSchema,
    sourceEdition: z.enum(['WLC/OSHB', 'SR GNT']),
    intro: safePlainText(10),
    traditionalEdition: z.literal('Almeida Clássica (1911)'),
    verses: z.array(ChapterVerseSchema).min(1),
    bibliography: z.array(BibliographyRefSchema).min(1),
  })
  .superRefine((chapter, ctx) => {
    if (chapter.language === 'grego' && chapter.sourceEdition !== 'SR GNT') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['sourceEdition'],
        message: 'Greek chapters must use sourceEdition "SR GNT".',
      });
    }
    if (
      (chapter.language === 'hebraico' || chapter.language === 'aramaico') &&
      chapter.sourceEdition !== 'WLC/OSHB'
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['sourceEdition'],
        message: 'Hebrew/Aramaic chapters must use sourceEdition "WLC/OSHB".',
      });
    }
    chapter.verses.forEach((verse, idx) => {
      if (verse.number !== idx + 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['verses', idx, 'number'],
          message: `Expected sequential verse number ${idx + 1}, got ${verse.number}.`,
        });
      }
    });
  });

export type BibliographySource = z.infer<typeof BibliographySourceSchema>;
export type BibliographyRef = z.infer<typeof BibliographyRefSchema>;
export type CriticalCitation = z.infer<typeof CriticalCitationSchema>;
export type KeyTerm = z.infer<typeof KeyTermSchema>;
export type Reviewer = z.infer<typeof ReviewerSchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type ConsensusLevel = z.infer<typeof ConsensusLevelSchema>;
export type Passage = z.infer<typeof PassageSchema>;
export type Dossier = z.infer<typeof DossierSchema>;
export type GlossaryEntry = z.infer<typeof GlossaryEntrySchema>;
export type ChapterVerse = z.infer<typeof ChapterVerseSchema>;
export type Chapter = z.infer<typeof ChapterSchema>;
