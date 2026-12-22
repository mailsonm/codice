import { describe, expect, it } from 'vitest';
import { validateCorpusIntegrity } from '../src/domain/integrity.js';
import type {
  BibliographySource,
  Dossier,
  GlossaryEntry,
  Passage,
} from '../src/domain/schemas.js';

function makeValidCorpus(): {
  bibliography: BibliographySource[];
  dossiers: Dossier[];
  passages: Passage[];
  glossary: GlossaryEntry[];
} {
  return {
    bibliography: [
      {
        id: 'bdb-1906',
        authors: ['Francis Brown', 'S. R. Driver', 'Charles A. Briggs'],
        title: 'A Hebrew and English Lexicon of the Old Testament',
        year: 1906,
        type: 'lexicon',
      },
    ],
    dossiers: [
      {
        slug: 'sexualidade',
        order: 1,
        title: 'Sexualidade',
        subtitle: 'Passagens fundamentais sobre hospitalidade e sexualidade.',
        summary: 'Estudo histórico-filológico de Gênesis 19 e Ezequiel 16.',
        passageIds: ['GEN/19/1-11', 'EZK/16/49'],
      },
    ],
    passages: [
      {
        id: 'GEN/19/1-11',
        dossierSlugs: ['sexualidade'],
        bookTitlePtBr: 'Gênesis',
        referenceLabel: 'Gênesis 19:1-11',
        language: 'hebraico',
        sourceEdition: 'WLC/OSHB',
        originalText: 'וַיָּבֹאוּ שְׁנֵי הַמַּלְאָכִים סְדֹמָה',
        transliterationPtBr: 'vayavo shnei hamalakhim sedomah',
        directTranslation: 'Os homens cercaram a casa exigindo conhecer os visitantes.',
        traditionalBaseline: {
          edition: 'Almeida Clássica (1911)',
          text: 'Cercaram a casa e chamaram a Ló, dizendo: Onde estão os homens?',
        },
        comparisonSummary: 'O texto destaca violência coletiva e quebra de hospitalidade.',
        historicalContext: 'No Antigo Oriente Próximo, a proteção ao hóspede era sagrada.',
        consensusLevel: 'consenso-amplo',
        editorialStatus: 'curated-bibliography',
        reviewers: [],
        companionRefs: ['EZK/16/49'],
        criticalCitations: [],
        keyTerms: [
          {
            id: 'yada',
            surfacePtBr: 'conhecer',
            originalScript: 'יָדַע',
            transliteration: 'yada',
            language: 'hebraico',
            literalMeaning: 'conhecer, saber, ter relação',
            philologicalFacts: 'Verbo hebraico polissêmico com mais de 900 ocorrências.',
            scholarlyAnalysis: 'No contexto de cerco, indica agressão sexual humilhante.',
            glossarySlug: 'yada-sodoma',
            bibliography: [{ sourceId: 'bdb-1906', locator: 'p. 393' }],
          },
        ],
        bibliography: [{ sourceId: 'bdb-1906', locator: 'p. 393' }],
      },
      {
        id: 'EZK/16/49',
        dossierSlugs: ['sexualidade'],
        bookTitlePtBr: 'Ezequiel',
        referenceLabel: 'Ezequiel 16:49',
        language: 'hebraico',
        sourceEdition: 'WLC/OSHB',
        originalText: 'הִנֵּה־זֶה הָיָה עֲוֺן סְדֹם',
        transliterationPtBr: 'hineh-zeh hayah avon sedom',
        directTranslation: 'Eis a iniquidade de Sodoma: soberba e negligência ao pobre.',
        traditionalBaseline: {
          edition: 'Almeida Clássica (1911)',
          text: 'Eis que esta foi a iniquidade de Sodoma, tua irmã: soberba e fartura.',
        },
        comparisonSummary: 'Ezequiel define o pecado de Sodoma como injustiça social.',
        historicalContext: 'Profecia do exílio babilônico reinterpretando a tradição de Sodoma.',
        consensusLevel: 'consenso-amplo',
        editorialStatus: 'curated-bibliography',
        reviewers: [],
        companionRefs: ['GEN/19/1-11'],
        criticalCitations: [],
        keyTerms: [
          {
            id: 'avon',
            surfacePtBr: 'iniquidade',
            originalScript: 'עָוֺן',
            transliteration: 'avon',
            language: 'hebraico',
            literalMeaning: 'culpa, perversão moral',
            philologicalFacts: 'Substantivo comum nos profetas para injustiça estrutural.',
            scholarlyAnalysis: 'O profeta explicita orgulho e omissão diante dos necessitados.',
            bibliography: [{ sourceId: 'bdb-1906', locator: 'p. 730' }],
          },
        ],
        bibliography: [{ sourceId: 'bdb-1906', locator: 'p. 730' }],
      },
    ],
    glossary: [
      {
        slug: 'yada-sodoma',
        term: 'Yada (Sodoma)',
        originalScript: 'יָדַע',
        transliteration: 'yada',
        language: 'hebraico',
        traditionalRendering: 'conhecer',
        directSense: 'conhecer ou submeter violentamente',
        philologicalFacts: 'Frequente em contextos cognitivos e raramente em sentido sexual.',
        misconceptionHistory: 'Leitura isolada apagou o paralelo explícito de Ezequiel 16:49.',
        consensusLevel: 'consenso-amplo',
        editorialStatus: 'curated-bibliography',
        reviewers: [],
        relatedPassages: ['GEN/19/1-11'],
        bibliography: [{ sourceId: 'bdb-1906' }],
      },
    ],
  };
}

describe('SEAM-03: corpus integrity validation', () => {
  it('accepts a coherent corpus with mutual companionRefs and valid cross-references', () => {
    expect(() => validateCorpusIntegrity(makeValidCorpus())).not.toThrow();
  });

  it('fails when companionRefs is self-referential or points to a missing passage', () => {
    const selfRef = makeValidCorpus();
    selfRef.passages[0]!.companionRefs = ['GEN/19/1-11'];
    expect(() => validateCorpusIntegrity(selfRef)).toThrow(/self-referential/i);

    const missingRef = makeValidCorpus();
    missingRef.passages[0]!.companionRefs = ['ROM/1/26-27'];
    expect(() => validateCorpusIntegrity(missingRef)).toThrow(/ROM\/1\/26-27/);
  });

  it('fails when surfacePtBr is absent from directTranslation', () => {
    const corpus = makeValidCorpus();
    corpus.passages[0]!.keyTerms[0]!.surfacePtBr = 'termo inexistente';
    expect(() => validateCorpusIntegrity(corpus)).toThrow(/surfacePtBr/);
  });

  it('fails when consensusLevel is debate-ativo without divergences', () => {
    const corpus = makeValidCorpus();
    corpus.passages[0]!.consensusLevel = 'debate-ativo';
    corpus.passages[0]!.divergences = undefined;
    corpus.passages[0]!.keyTerms[0]!.divergences = undefined;
    expect(() => validateCorpusIntegrity(corpus)).toThrow(/debate-ativo/);
  });

  it('fails when glossarySlug or bibliography sourceId does not exist', () => {
    const badGlossary = makeValidCorpus();
    badGlossary.passages[0]!.keyTerms[0]!.glossarySlug = 'missing-slug';
    expect(() => validateCorpusIntegrity(badGlossary)).toThrow(/missing-slug/);

    const badSource = makeValidCorpus();
    badSource.passages[0]!.bibliography = [{ sourceId: 'unknown-source' }];
    expect(() => validateCorpusIntegrity(badSource)).toThrow(/unknown-source/);
  });

  it('fails on bidirectional mismatch between keyTerm.glossarySlug and glossary.relatedPassages', () => {
    const corpus = makeValidCorpus();
    corpus.glossary[0]!.relatedPassages = ['EZK/16/49'];
    expect(() => validateCorpusIntegrity(corpus)).toThrow(/relatedPassages/);
  });
});
