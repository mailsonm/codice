import { describe, expect, it } from 'vitest';
import {
  BibliographySourceSchema,
  CriticalCitationSchema,
  DossierSchema,
  GlossaryEntrySchema,
  KeyTermSchema,
  PassageSchema,
} from '../src/domain/schemas.js';

function makeValidPassage() {
  return {
    id: '1CO/6/9',
    dossierSlugs: ['sexualidade-e-relacoes-homoafetivas'],
    bookTitlePtBr: '1 Coríntios',
    referenceLabel: '1 Coríntios 6:9',
    language: 'grego' as const,
    sourceEdition: 'SR GNT' as const,
    originalText: 'οὔτε μαλακοὶ οὔτε ἀρσενοκοῖται',
    transliterationPtBr: 'oute malakoi oute arsenokoitai',
    directTranslation:
      'Nem os passivos-efeminados nem os praticantes de exploração sexual masculina herdarão o reino.',
    traditionalBaseline: {
      edition: 'Almeida Clássica (1911)' as const,
      text: 'Nem os efeminados, nem os sodomitas herdarão o reino de Deus.',
    },
    comparisonSummary:
      'A tradução tradicional funde termos gregos distintos em categorias anacrônicas.',
    historicalContext:
      'No mundo greco-romano do século I, os termos designavam papéis específicos de exploração e status.',
    consensusLevel: 'debate-ativo' as const,
    divergences:
      'Léxicos e historiadores divergem sobre o alcance exato de arsenokoitai na antiguidade.',
    editorialStatus: 'curated-bibliography' as const,
    companionRefs: [],
    criticalCitations: [
      {
        sourceEdition: 'NVI' as const,
        quotedFragment: 'nem os que praticam homossexualismo',
        attribution: 'Nova Versão Internacional (Biblica)',
        analyticalNote:
          'Insere categoria clínica moderna ausente do léxico grego do século I.',
      },
    ],
    keyTerms: [
      {
        id: 'arsenokoitai',
        surfacePtBr: 'praticantes de exploração sexual masculina',
        originalScript: 'ἀρσενοκοῖται',
        transliteration: 'arsenokoitai',
        language: 'grego' as const,
        literalMeaning: 'homem-leito (composto raro)',
        philologicalFacts: 'Primeira ocorrência literária documentada em 1 Coríntios 6:9.',
        scholarlyAnalysis:
          'O termo combina arsen (homem) e koite (leito), frequentemente associado a exploração.',
        glossarySlug: 'arsenokoitai',
        bibliography: [{ sourceId: 'bdag-2000', locator: 'p. 135' }],
      },
    ],
    bibliography: [{ sourceId: 'bdag-2000', locator: 'p. 135' }],
  };
}

describe('SEAM-02: Zod schemas', () => {
  it('accepts valid bibliography source, dossier, passage, and glossary entry', () => {
    expect(
      BibliographySourceSchema.parse({
        id: 'bdag-2000',
        authors: ['Walter Bauer', 'Frederick W. Danker'],
        title: 'A Greek-English Lexicon of the New Testament',
        year: 2000,
        publisher: 'University of Chicago Press',
        type: 'lexicon',
      }),
    ).toBeTruthy();

    expect(
      DossierSchema.parse({
        slug: 'sexualidade-e-relacoes-homoafetivas',
        order: 1,
        title: 'Sexualidade e Relações Homoafetivas',
        subtitle: 'Análise filológica de passagens frequentemente usadas fora de contexto.',
        summary: 'Exame direto dos manuscritos hebraicos e gregos sem anacronismos.',
        passageIds: ['1CO/6/9'],
      }),
    ).toBeTruthy();

    expect(PassageSchema.parse(makeValidPassage())).toBeTruthy();

    expect(
      GlossaryEntrySchema.parse({
        slug: 'arsenokoitai',
        term: 'Arsenokoitai',
        originalScript: 'ἀρσενοκοῖται',
        transliteration: 'arsenokoitai',
        language: 'grego',
        traditionalRendering: 'sodomitas / homossexuais',
        directSense: 'composto raro ligado a leito masculino e exploração',
        philologicalFacts: 'Hápax paulino com paralelos raros em listas de vícios.',
        misconceptionHistory: 'Traduzido no século XX por categorias modernas.',
        consensusLevel: 'debate-ativo',
        editorialStatus: 'curated-bibliography',
        relatedPassages: ['1CO/6/9'],
        bibliography: [{ sourceId: 'bdag-2000' }],
      }),
    ).toBeTruthy();
  });

  it('rejects CriticalCitation exceeding 180 characters or 25 words, or missing attribution', () => {
    const over180Chars = 'a'.repeat(181);
    expect(() =>
      CriticalCitationSchema.parse({
        sourceEdition: 'NVI',
        quotedFragment: over180Chars,
        attribution: 'Biblica',
        analyticalNote: 'Nota analítica suficientemente longa.',
      }),
    ).toThrow();

    const over25Words = Array.from({ length: 26 }, (_, i) => `w${i}`).join(' ');
    expect(over25Words.length).toBeLessThanOrEqual(180);
    expect(() =>
      CriticalCitationSchema.parse({
        sourceEdition: 'ARA',
        quotedFragment: over25Words,
        attribution: 'SBB',
        analyticalNote: 'Nota analítica suficientemente longa.',
      }),
    ).toThrow();

    expect(() =>
      CriticalCitationSchema.parse({
        sourceEdition: 'NVI',
        quotedFragment: 'trecho curto',
        attribution: '',
        analyticalNote: 'Nota analítica suficientemente longa.',
      }),
    ).toThrow();
  });

  it('rejects incompatible language/sourceEdition pairing and non-Almeida 1911 baseline', () => {
    const badSource = makeValidPassage();
    // @ts-expect-error testing runtime rejection of invalid pairing
    badSource.sourceEdition = 'WLC/OSHB';
    expect(() => PassageSchema.parse(badSource)).toThrow();

    const badHebrew = makeValidPassage();
    // @ts-expect-error testing runtime rejection of invalid pairing
    badHebrew.language = 'hebraico';
    expect(() => PassageSchema.parse(badHebrew)).toThrow();

    const badBaseline = makeValidPassage();
    // @ts-expect-error testing runtime rejection of non-1911 edition
    badBaseline.traditionalBaseline.edition = 'NVI';
    expect(() => PassageSchema.parse(badBaseline)).toThrow();
  });

  it('rejects unsafe HTML/script content in schema text fields', () => {
    expect(() =>
      KeyTermSchema.parse({
        id: 'malakoi',
        surfacePtBr: '<b>efeminados</b>',
        originalScript: 'μαλακοὶ',
        transliteration: 'malakoi',
        language: 'grego',
        literalMeaning: 'macio, delicado',
        philologicalFacts: 'Uso clássico em filosofia e medicina grega.',
        scholarlyAnalysis: 'Designava falta de autocontrole ou papel passivo.',
        bibliography: [{ sourceId: 'bdag-2000' }],
      }),
    ).toThrow();
  });

  it('requires at least one reviewer when editorialStatus is scholar-reviewed', () => {
    const missingReviewer = makeValidPassage();
    // @ts-expect-error testing runtime rejection of missing reviewers
    missingReviewer.editorialStatus = 'scholar-reviewed';
    expect(() => PassageSchema.parse(missingReviewer)).toThrow();

    const withReviewer = {
      ...makeValidPassage(),
      editorialStatus: 'scholar-reviewed' as const,
      reviewers: [
        {
          name: 'Dra. Helena Costa',
          affiliation: 'Universidade de São Paulo',
          credentials: 'Doutora em Filologia Clássica',
          reviewedAt: '2026-12-21',
        },
      ],
    };
    expect(PassageSchema.parse(withReviewer).reviewers).toHaveLength(1);
  });
});
